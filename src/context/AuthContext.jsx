import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  supabase,
  isSupabaseConfigured,
  AUTH_MESSAGES,
  classifyAuthError,
  safeLogAuthError
} from '../lib/supabase';

import { normalizeUsername, validateUsernameFormat } from '../utils/authValidators';

const AuthContext = createContext(null);

function buildAvatarUrl(name = 'Member') {
  return `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}&backgroundColor=0F1E3A&textColor=FFFFFF`;
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup' | 'forgot'
  const [redirectPath, setRedirectPath] = useState(null);

  const ensureConfigured = () => {
    if (!isSupabaseConfigured()) {
      throw new Error(AUTH_MESSAGES.CONFIG_MISSING);
    }
  };

  const fetchProfile = useCallback(async (authUser) => {
    if (!authUser) {
      setUser(null);
      setProfile(null);
      return null;
    }

    try {
      let dbProfile = null;
      if (isSupabaseConfigured()) {
        try {
          const { data, error } = await supabase
            .from('profiles')
            .select('id, full_name, username, state, created_at')
            .eq('id', authUser.id)
            .maybeSingle();

          if (!error && data) {
            dbProfile = data;
          }
        } catch (err) {
          safeLogAuthError('fetchProfile:query', err);
        }
      }

      const meta = authUser.user_metadata || {};
      const resolvedName =
        dbProfile?.full_name ||
        meta.full_name ||
        meta.name ||
        dbProfile?.username ||
        authUser.email?.split('@')[0] ||
        'INDSTATE Member';

      const unifiedUser = {
        id: authUser.id,
        email: authUser.email,
        full_name: resolvedName,
        name: resolvedName,
        username: dbProfile?.username || meta.username || '',
        state: dbProfile?.state || meta.state || '',
        city: meta.city || '',
        phone: meta.phone || '',
        role: meta.role || 'Buyer',
        hasProfileRow: Boolean(dbProfile),
        avatar: meta.avatar_url || meta.picture || buildAvatarUrl(resolvedName),
        createdAt: dbProfile?.created_at || authUser.created_at || new Date().toISOString()
      };

      setProfile(unifiedUser);
      setUser(unifiedUser);
      return unifiedUser;
    } catch (err) {
      safeLogAuthError('fetchProfile:catch', err);
      const fallbackName = authUser.email?.split('@')[0] || 'INDSTATE Member';
      const fallbackUser = {
        id: authUser.id,
        email: authUser.email,
        full_name: fallbackName,
        name: fallbackName,
        username: '',
        state: '',
        city: '',
        phone: '',
        role: 'Buyer',
        hasProfileRow: false,
        avatar: buildAvatarUrl(fallbackName),
        createdAt: authUser.created_at || new Date().toISOString()
      };
      setProfile(fallbackUser);
      setUser(fallbackUser);
      return fallbackUser;
    }
  }, []);

  useEffect(() => {
    let isMounted = true;

    const initSession = async () => {
      try {
        if (!isSupabaseConfigured()) {
          if (isMounted) {
            setSession(null);
            setUser(null);
            setProfile(null);
            setIsLoading(false);
          }
          return;
        }

        const { data: { session: existingSession }, error } = await supabase.auth.getSession();
        if (error) {
          safeLogAuthError('initSession:getSession', error);
        }

        if (isMounted) {
          setSession(existingSession || null);
          if (existingSession?.user) {
            await fetchProfile(existingSession.user);
          } else {
            setUser(null);
            setProfile(null);
          }
        }
      } catch (err) {
        safeLogAuthError('initSession:catch', err);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    initSession();

    if (!isSupabaseConfigured()) {
      return () => {
        isMounted = false;
      };
    }

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, nextSession) => {
      if (!isMounted) return;

      setSession(nextSession || null);

      if (nextSession?.user) {
        void fetchProfile(nextSession.user);
      } else if (event === 'SIGNED_OUT' || !nextSession) {
        setUser(null);
        setProfile(null);
      }
      setIsLoading(false);
    });

    return () => {
      isMounted = false;
      subscription?.unsubscribe();
    };
  }, [fetchProfile]);

  const checkUsernameAvailability = async (usernameInput) => {
    ensureConfigured();
    const clean = normalizeUsername(usernameInput);
    const formatError = validateUsernameFormat(clean);
    if (formatError) {
      throw new Error(formatError);
    }

    try {
      const { data, error } = await supabase.rpc('get_email_by_username', {
        username: clean
      });

      if (error) {
        throw new Error(classifyAuthError(error, 'checkUsernameAvailability'));
      }

      return {
        available: !data,
        normalizedUsername: clean
      };
    } catch (err) {
      throw new Error(classifyAuthError(err, 'checkUsernameAvailability'));
    }
  };

  // Signup Step 1: Validate fields, verify username availability, send 6-digit OTP
  const sendSignupOtp = async ({ fullName, email, username, state }) => {
    ensureConfigured();

    const cleanName = String(fullName || '').trim();
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanUsername = normalizeUsername(username);
    const cleanState = String(state || '').trim();

    if (!cleanName) throw new Error('Full Name is required.');
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      throw new Error(AUTH_MESSAGES.INVALID_EMAIL);
    }

    const usernameErr = validateUsernameFormat(cleanUsername);
    if (usernameErr) throw new Error(usernameErr);

    if (!cleanState) throw new Error(AUTH_MESSAGES.STATE_REQUIRED);

    const { available } = await checkUsernameAvailability(cleanUsername);
    if (!available) {
      throw new Error(AUTH_MESSAGES.USERNAME_TAKEN);
    }

    try {
      const { data, error } = await supabase.auth.signInWithOtp({
        email: cleanEmail,
        options: {
          shouldCreateUser: true
        }
      });

      if (error) {
        throw new Error(classifyAuthError(error, 'sendSignupOtp'));
      }

      return data;
    } catch (err) {
      throw new Error(classifyAuthError(err, 'sendSignupOtp'));
    }
  };

  // Signup Step 2: Verify 6-digit email OTP
  const verifySignupOtp = async (email, token) => {
    ensureConfigured();

    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanToken = String(token || '').replace(/\D/g, '').trim();

    if (cleanToken.length !== 6) {
      throw new Error('Please enter all 6 digits of the verification code.');
    }

    try {
      const { data, error } = await supabase.auth.verifyOtp({
        email: cleanEmail,
        token: cleanToken,
        type: 'email'
      });

      if (error || !data?.user) {
        throw new Error(classifyAuthError(error || { message: 'Invalid token' }, 'verifySignupOtp'));
      }

      // If a complete profile row already exists, prevent overwriting an existing account
      const { data: existingProfile } = await supabase
        .from('profiles')
        .select('id')
        .eq('id', data.user.id)
        .maybeSingle();

      if (existingProfile) {
        await supabase.auth.signOut();
        throw new Error(AUTH_MESSAGES.USER_EXISTS);
      }

      setSession(data.session || null);
      return data;
    } catch (err) {
      throw new Error(classifyAuthError(err, 'verifySignupOtp'));
    }
  };

  // Signup Step 3: Set password via updateUser and insert profiles row
  const completeSignup = async ({ fullName, username, state, password }) => {
    ensureConfigured();

    const cleanName = String(fullName || '').trim();
    const cleanUsername = normalizeUsername(username);
    const cleanState = String(state || '').trim();

    if (!cleanName) throw new Error('Full Name is required.');
    const usernameErr = validateUsernameFormat(cleanUsername);
    if (usernameErr) throw new Error(usernameErr);
    if (!cleanState) throw new Error(AUTH_MESSAGES.STATE_REQUIRED);
    if (!password || password.length < 8) {
      throw new Error(AUTH_MESSAGES.WEAK_PASSWORD);
    }

    try {
      const { data: updatedAuth, error: updateErr } = await supabase.auth.updateUser({
        password,
        data: {
          full_name: cleanName,
          username: cleanUsername,
          state: cleanState
        }
      });

      if (updateErr) {
        throw new Error(classifyAuthError(updateErr, 'completeSignup:updateUser'));
      }

      const activeUser = updatedAuth?.user || session?.user;
      if (!activeUser?.id) {
        throw new Error('Your verification session expired. Please verify your email again.');
      }

      const { error: insertErr } = await supabase
        .from('profiles')
        .upsert(
          {
            id: activeUser.id,
            full_name: cleanName,
            username: cleanUsername,
            state: cleanState
          },
          { onConflict: 'id' }
        );

      if (insertErr) {
        throw new Error(classifyAuthError(insertErr, 'completeSignup:insertProfile'));
      }

      const loadedUser = await fetchProfile(activeUser);
      return { user: loadedUser };
    } catch (err) {
      throw new Error(classifyAuthError(err, 'completeSignup'));
    }
  };

  // Login Tab 1: Email OR Username + Password
  const signInWithPassword = async (identifier, password) => {
    ensureConfigured();

    const cleanIdentifier = String(identifier || '').trim();
    if (!cleanIdentifier || !password) {
      throw new Error('Please enter both your email/username and password.');
    }

    let resolvedEmail = cleanIdentifier.toLowerCase();

    if (!cleanIdentifier.includes('@')) {
      const cleanUsername = normalizeUsername(cleanIdentifier);
      try {
        const { data: lookedUpEmail, error: rpcErr } = await supabase.rpc('get_email_by_username', {
          username: cleanUsername
        });

        if (rpcErr) {
          throw new Error(classifyAuthError(rpcErr, 'get_email_by_username'));
        }

        if (!lookedUpEmail) {
          throw new Error(AUTH_MESSAGES.INVALID_CREDENTIALS);
        }

        resolvedEmail = String(lookedUpEmail).trim().toLowerCase();
      } catch (err) {
        throw new Error(classifyAuthError(err, 'signInWithPassword:usernameLookup'));
      }
    }

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: resolvedEmail,
        password
      });

      if (error || !data?.user) {
        throw new Error(classifyAuthError(error || { message: 'Invalid login credentials' }, 'signInWithPassword'));
      }

      setSession(data.session || null);
      const loggedUser = await fetchProfile(data.user);
      return { user: loggedUser, session: data.session };
    } catch (err) {
      throw new Error(classifyAuthError(err, 'signInWithPassword'));
    }
  };

  // Login Tab 2: Email OTP (shouldCreateUser: false)
  const sendLoginOtp = async (email) => {
    ensureConfigured();

    const cleanEmail = String(email || '').trim().toLowerCase();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      throw new Error(AUTH_MESSAGES.INVALID_EMAIL);
    }

    try {
      const { data, error } = await supabase.auth.signInWithOtp({
        email: cleanEmail,
        options: {
          shouldCreateUser: false
        }
      });

      if (error) {
        throw new Error(classifyAuthError(error, 'sendLoginOtp'));
      }

      return data;
    } catch (err) {
      throw new Error(classifyAuthError(err, 'sendLoginOtp'));
    }
  };

  const verifyLoginOtp = async (email, token) => {
    ensureConfigured();

    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanToken = String(token || '').replace(/\D/g, '').trim();

    if (cleanToken.length !== 6) {
      throw new Error('Please enter all 6 digits of the verification code.');
    }

    try {
      const { data, error } = await supabase.auth.verifyOtp({
        email: cleanEmail,
        token: cleanToken,
        type: 'email'
      });

      if (error || !data?.user) {
        throw new Error(classifyAuthError(error || { message: 'Invalid token' }, 'verifyLoginOtp'));
      }

      setSession(data.session || null);
      const loggedUser = await fetchProfile(data.user);
      return { user: loggedUser, session: data.session };
    } catch (err) {
      throw new Error(classifyAuthError(err, 'verifyLoginOtp'));
    }
  };

  // Forgot Password Step 1: Send Recovery OTP
  const sendPasswordResetOtp = async (email) => {
    ensureConfigured();

    const cleanEmail = String(email || '').trim().toLowerCase();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      throw new Error(AUTH_MESSAGES.INVALID_EMAIL);
    }

    try {
      const { data, error } = await supabase.auth.resetPasswordForEmail(cleanEmail);
      if (error) {
        throw new Error(classifyAuthError(error, 'sendPasswordResetOtp'));
      }
      return data;
    } catch (err) {
      throw new Error(classifyAuthError(err, 'sendPasswordResetOtp'));
    }
  };

  // Forgot Password Step 2: Verify Recovery OTP
  const verifyPasswordResetOtp = async (email, token) => {
    ensureConfigured();

    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanToken = String(token || '').replace(/\D/g, '').trim();

    if (cleanToken.length !== 6) {
      throw new Error('Please enter all 6 digits of the verification code.');
    }

    try {
      const { data, error } = await supabase.auth.verifyOtp({
        email: cleanEmail,
        token: cleanToken,
        type: 'recovery'
      });

      if (error || !data?.user) {
        throw new Error(classifyAuthError(error || { message: 'Invalid token' }, 'verifyPasswordResetOtp'));
      }

      setSession(data.session || null);
      return data;
    } catch (err) {
      throw new Error(classifyAuthError(err, 'verifyPasswordResetOtp'));
    }
  };

  // Forgot Password Step 3 & Profile password update
  const resetPassword = async (newPassword) => {
    ensureConfigured();

    if (!newPassword || newPassword.length < 8) {
      throw new Error(AUTH_MESSAGES.WEAK_PASSWORD);
    }

    try {
      const { data, error } = await supabase.auth.updateUser({
        password: newPassword
      });

      if (error) {
        throw new Error(classifyAuthError(error, 'resetPassword'));
      }

      if (data?.user) {
        await fetchProfile(data.user);
      }

      return { success: true, user: data?.user };
    } catch (err) {
      throw new Error(classifyAuthError(err, 'resetPassword'));
    }
  };

  // Profile updates for authenticated users (used by ProfilePage)
  const updateProfile = async (updates = {}) => {
    ensureConfigured();
    if (!session?.user) {
      throw new Error('Please sign in to update your profile.');
    }

    try {
      const { data: updatedAuth, error: metaErr } = await supabase.auth.updateUser({
        data: updates
      });
      if (metaErr) {
        throw new Error(classifyAuthError(metaErr, 'updateProfile:auth'));
      }

      const profileFields = {};
      if (updates.full_name) profileFields.full_name = String(updates.full_name).trim();
      if (updates.state) profileFields.state = String(updates.state).trim();

      if (Object.keys(profileFields).length > 0) {
        const { error: dbErr } = await supabase
          .from('profiles')
          .update(profileFields)
          .eq('id', session.user.id);

        if (dbErr) {
          throw new Error(classifyAuthError(dbErr, 'updateProfile:db'));
        }
      }

      return await fetchProfile(updatedAuth?.user || session.user);
    } catch (err) {
      throw new Error(classifyAuthError(err, 'updateProfile'));
    }
  };

  const switchRole = async (newRole) => {
    if (!session?.user) return;
    await updateProfile({ role: newRole });
  };

  const signOut = async () => {
    try {
      if (isSupabaseConfigured()) {
        await supabase.auth.signOut();
      }
    } catch (err) {
      safeLogAuthError('signOut', err);
    } finally {
      setSession(null);
      setUser(null);
      setProfile(null);
      setIsAuthModalOpen(false);
    }
  };

  const openAuthModal = (mode = 'login', redirect = null) => {
    setAuthMode(mode);
    if (redirect) setRedirectPath(redirect);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  return (
    <AuthContext.Provider
      value={{
        session,
        user,
        profile,
        isAuthenticated: Boolean(session?.user),
        isLoading,
        isConfigured: isSupabaseConfigured(),
        isAuthModalOpen,
        setIsAuthModalOpen,
        authMode,
        setAuthMode,
        openAuthModal,
        closeAuthModal,
        redirectPath,
        setRedirectPath,
        fetchProfile,
        checkUsernameAvailability,
        sendSignupOtp,
        verifySignupOtp,
        completeSignup,
        signInWithPassword,
        sendLoginOtp,
        verifyLoginOtp,
        sendPasswordResetOtp,
        verifyPasswordResetOtp,
        resetPassword,
        updateProfile,
        switchRole,
        signOut,
        logout: signOut,
        signIn: signInWithPassword,
        login: signInWithPassword
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
