import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  ArrowLeft,
  ShieldCheck,
  Lock,
  Mail,
  User,
  MapPin,
  Loader2,
  X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { normalizeUsername, validateUsernameFormat } from '../../utils/authValidators';
import { INDIAN_STATES, UNION_TERRITORIES } from '../../data/indianStatesAndCities';
import IndstateLogo from '../common/IndstateLogo';
import OtpInput from './OtpInput';
import PasswordStrengthIndicator from './PasswordStrengthIndicator';

const OTP_COOLDOWN_SECONDS = 30;

export default function AuthExperience({
  initialMode = 'login',
  redirectTo = '/',
  isModal = false,
  onSuccess,
  onClose
}) {
  const {
    isAuthenticated,
    user,
    sendSignupOtp,
    verifySignupOtp,
    completeSignup,
    signInWithPassword,
    sendLoginOtp,
    verifyLoginOtp,
    sendPasswordResetOtp,
    verifyPasswordResetOtp,
    resetPassword
  } = useAuth();

  const navigate = useNavigate();

  // Primary mode: 'login' | 'signup' | 'forgot'
  const [mode, setMode] = useState(initialMode);
  // Login tab: 'password' | 'otp'
  const [loginTab, setLoginTab] = useState('password');
  // Sub-step per flow
  const [loginOtpStep, setLoginOtpStep] = useState('email'); // 'email' | 'otp'
  const [signupStep, setSignupStep] = useState('details'); // 'details' | 'otp' | 'password'
  const [forgotStep, setForgotStep] = useState('email'); // 'email' | 'otp' | 'password'

  // Prevents auto-redirect mid-OTP/password setup when session is established before completion
  const midFlowRef = useRef(false);

  // Login fields
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [loginOtpEmail, setLoginOtpEmail] = useState('');
  const [loginOtpDigits, setLoginOtpDigits] = useState(['', '', '', '', '', '']);

  // Signup fields
  const [fullName, setFullName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [username, setUsername] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [signupOtpDigits, setSignupOtpDigits] = useState(['', '', '', '', '', '']);
  const [signupPassword, setSignupPassword] = useState('');
  const [signupConfirmPassword, setSignupConfirmPassword] = useState('');
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [showSignupConfirm, setShowSignupConfirm] = useState(false);

  // Forgot password fields
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotOtpDigits, setForgotOtpDigits] = useState(['', '', '', '', '', '']);
  const [forgotPassword, setForgotPassword] = useState('');
  const [forgotConfirmPassword, setForgotConfirmPassword] = useState('');
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [showForgotConfirm, setShowForgotConfirm] = useState(false);

  // Shared UI states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [cooldown, setCooldown] = useState(0);

  // Redirect already logged-in users with completed profile when visiting /login or /register
  useEffect(() => {
    if (!isModal && isAuthenticated && user?.hasProfileRow && !midFlowRef.current) {
      navigate(redirectTo || '/', { replace: true });
    }
  }, [isModal, isAuthenticated, user, redirectTo, navigate]);

  // 30-second OTP resend countdown
  useEffect(() => {
    if (cooldown <= 0) return undefined;
    const timer = setTimeout(() => setCooldown((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  const clearAlerts = () => {
    setErrorMessage('');
    setSuccessMessage('');
  };

  const switchMode = (nextMode) => {
    clearAlerts();
    midFlowRef.current = false;
    setMode(nextMode);
    if (nextMode === 'login') {
      setLoginOtpStep('email');
      setLoginOtpDigits(['', '', '', '', '', '']);
    } else if (nextMode === 'signup') {
      setSignupStep('details');
      setSignupOtpDigits(['', '', '', '', '', '']);
    } else if (nextMode === 'forgot') {
      setForgotStep('email');
      setForgotOtpDigits(['', '', '', '', '', '']);
    }
    setCooldown(0);
  };

  const finishAuthSuccess = (destination = redirectTo || '/') => {
    midFlowRef.current = false;
    if (onSuccess) {
      onSuccess(destination);
      return;
    }
    navigate(destination, { replace: true });
  };

  // --- LOGIN: PASSWORD TAB ---
  const handlePasswordLogin = async (e) => {
    e.preventDefault();
    clearAlerts();

    if (!loginIdentifier.trim() || !loginPassword) {
      setErrorMessage('Please enter your email or username and password.');
      return;
    }

    setIsSubmitting(true);
    try {
      await signInWithPassword(loginIdentifier, loginPassword);
      finishAuthSuccess(redirectTo || '/');
    } catch (err) {
      setErrorMessage(err.message || 'Could not sign in. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- LOGIN: EMAIL OTP TAB ---
  const handleSendLoginOtp = async (e) => {
    if (e) e.preventDefault();
    clearAlerts();

    const cleanEmail = loginOtpEmail.trim().toLowerCase();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMessage('Please enter a valid registered email address.');
      return;
    }

    setIsSubmitting(true);
    try {
      await sendLoginOtp(cleanEmail);
      setLoginOtpStep('otp');
      setLoginOtpDigits(['', '', '', '', '', '']);
      setCooldown(OTP_COOLDOWN_SECONDS);
      setSuccessMessage(`A 6-digit login code has been sent to ${cleanEmail}.`);
    } catch (err) {
      setErrorMessage(err.message || 'Unable to send login code.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerifyLoginOtp = async (e, overrideCode = null) => {
    if (e) e.preventDefault();
    clearAlerts();

    const code = overrideCode || loginOtpDigits.join('');
    if (code.length !== 6) {
      setErrorMessage('Please enter all 6 digits of the verification code.');
      return;
    }

    setIsSubmitting(true);
    try {
      await verifyLoginOtp(loginOtpEmail, code);
      finishAuthSuccess(redirectTo || '/');
    } catch (err) {
      setErrorMessage(err.message || 'Invalid verification code.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- SIGNUP FLOW ---
  const handleSendSignupOtp = async (e) => {
    if (e) e.preventDefault();
    clearAlerts();

    const cleanName = fullName.trim();
    const cleanEmail = signupEmail.trim().toLowerCase();
    const cleanUsername = normalizeUsername(username);

    if (!cleanName) {
      setErrorMessage('Full Name is required.');
      return;
    }
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    const usernameErr = validateUsernameFormat(cleanUsername);
    if (usernameErr) {
      setErrorMessage(usernameErr);
      return;
    }
    if (!selectedState) {
      setErrorMessage('Please select your State or Union Territory.');
      return;
    }

    setUsername(cleanUsername);
    setIsSubmitting(true);
    midFlowRef.current = true;
    try {
      await sendSignupOtp({
        fullName: cleanName,
        email: cleanEmail,
        username: cleanUsername,
        state: selectedState
      });
      setSignupStep('otp');
      setSignupOtpDigits(['', '', '', '', '', '']);
      setCooldown(OTP_COOLDOWN_SECONDS);
      setSuccessMessage(`Verification code sent to ${cleanEmail}.`);
    } catch (err) {
      midFlowRef.current = false;
      setErrorMessage(err.message || 'Unable to start sign up.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerifySignupOtp = async (e, overrideCode = null) => {
    if (e) e.preventDefault();
    clearAlerts();

    const code = overrideCode || signupOtpDigits.join('');
    if (code.length !== 6) {
      setErrorMessage('Please enter all 6 digits of the verification code.');
      return;
    }

    setIsSubmitting(true);
    midFlowRef.current = true;
    try {
      await verifySignupOtp(signupEmail, code);
      setSignupStep('password');
      setSuccessMessage('Email verified. Now create a password to finish setting up your account.');
    } catch (err) {
      setErrorMessage(err.message || 'Verification failed. Please check the code.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCompleteSignup = async (e) => {
    e.preventDefault();
    clearAlerts();

    if (!signupPassword || signupPassword.length < 8) {
      setErrorMessage('Password must be at least 8 characters long.');
      return;
    }
    if (signupPassword !== signupConfirmPassword) {
      setErrorMessage('Passwords do not match.');
      return;
    }

    setIsSubmitting(true);
    midFlowRef.current = true;
    try {
      await completeSignup({
        fullName,
        username,
        state: selectedState,
        password: signupPassword
      });
      setSuccessMessage('Account created! Redirecting you to INDSTATE...');
      setTimeout(() => {
        finishAuthSuccess('/');
      }, 450);
    } catch (err) {
      setErrorMessage(err.message || 'Could not save your account. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- FORGOT PASSWORD FLOW ---
  const handleSendForgotOtp = async (e) => {
    if (e) e.preventDefault();
    clearAlerts();

    const cleanEmail = forgotEmail.trim().toLowerCase();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    midFlowRef.current = true;
    try {
      await sendPasswordResetOtp(cleanEmail);
      setForgotStep('otp');
      setForgotOtpDigits(['', '', '', '', '', '']);
      setCooldown(OTP_COOLDOWN_SECONDS);
      setSuccessMessage(`A 6-digit recovery code has been sent to ${cleanEmail}.`);
    } catch (err) {
      midFlowRef.current = false;
      setErrorMessage(err.message || 'Unable to send recovery code.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerifyForgotOtp = async (e, overrideCode = null) => {
    if (e) e.preventDefault();
    clearAlerts();

    const code = overrideCode || forgotOtpDigits.join('');
    if (code.length !== 6) {
      setErrorMessage('Please enter all 6 digits of the recovery code.');
      return;
    }

    setIsSubmitting(true);
    midFlowRef.current = true;
    try {
      await verifyPasswordResetOtp(forgotEmail, code);
      setForgotStep('password');
      setSuccessMessage('Code verified. Set your new password below.');
    } catch (err) {
      setErrorMessage(err.message || 'Invalid or expired recovery code.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetForgotPassword = async (e) => {
    e.preventDefault();
    clearAlerts();

    if (!forgotPassword || forgotPassword.length < 8) {
      setErrorMessage('Password must be at least 8 characters long.');
      return;
    }
    if (forgotPassword !== forgotConfirmPassword) {
      setErrorMessage('Passwords do not match.');
      return;
    }

    setIsSubmitting(true);
    midFlowRef.current = true;
    try {
      await resetPassword(forgotPassword);
      setSuccessMessage('Password updated. You are now signed in.');
      setTimeout(() => {
        finishAuthSuccess(redirectTo || '/');
      }, 500);
    } catch (err) {
      setErrorMessage(err.message || 'Failed to update password.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const fieldStyle = {
    width: '100%',
    padding: '11px 14px',
    borderRadius: 'var(--radius-md)',
    border: '1px solid var(--border-color)',
    fontSize: '14px',
    fontFamily: 'var(--font-body)',
    color: 'var(--navy)',
    background: 'var(--white)',
    outline: 'none'
  };

  const labelStyle = {
    display: 'block',
    fontSize: '13px',
    fontWeight: 600,
    color: 'var(--navy)',
    marginBottom: '6px'
  };

  const renderLoadingButtonContent = (idleText, loadingText) =>
    isSubmitting ? (
      <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
        <Loader2 size={16} className="spin-slow" />
        <span>{loadingText}</span>
      </span>
    ) : (
      idleText
    );

  const authCardContent = (
    <div
      className="auth-form-panel"
      style={{
        background: 'var(--white)',
        padding: isModal ? 'clamp(22px, 4vw, 32px)' : 'clamp(24px, 4vw, 40px)',
        position: 'relative'
      }}
    >
      {isModal && onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close sign in dialog"
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            background: 'none',
            border: 'none',
            color: 'var(--navy)',
            cursor: 'pointer',
            padding: '6px',
            borderRadius: 'var(--radius-sm)'
          }}
        >
          <X size={20} />
        </button>
      )}

      {/* Compact logo on mobile or modal */}
      <div className={isModal ? '' : 'auth-mobile-logo'} style={{ marginBottom: '18px' }}>
        <IndstateLogo height={36} />
      </div>

      {/* Mode Switcher: Sign In / Create Account */}
      {mode !== 'forgot' && (
        <div
          role="tablist"
          aria-label="Authentication mode"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '6px',
            padding: '4px',
            background: 'var(--bg-tint-subtle)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-md)',
            marginBottom: '22px'
          }}
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'login'}
            onClick={() => switchMode('login')}
            style={{
              padding: '9px 12px',
              borderRadius: 'var(--radius-sm)',
              border: mode === 'login' ? '1px solid var(--brass)' : '1px solid transparent',
              background: mode === 'login' ? 'var(--navy)' : 'transparent',
              color: mode === 'login' ? 'var(--white)' : 'var(--navy)',
              fontSize: '13.5px',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'background 0.2s ease, color 0.2s ease'
            }}
          >
            Sign In
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'signup'}
            onClick={() => switchMode('signup')}
            style={{
              padding: '9px 12px',
              borderRadius: 'var(--radius-sm)',
              border: mode === 'signup' ? '1px solid var(--brass)' : '1px solid transparent',
              background: mode === 'signup' ? 'var(--navy)' : 'transparent',
              color: mode === 'signup' ? 'var(--white)' : 'var(--navy)',
              fontSize: '13.5px',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'background 0.2s ease, color 0.2s ease'
            }}
          >
            Sign Up
          </button>
        </div>
      )}

      {/* Heading */}
      <div style={{ marginBottom: '18px' }}>
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '26px',
            fontWeight: 600,
            color: 'var(--navy)',
            lineHeight: 1.25,
            margin: 0
          }}
        >
          {mode === 'login' && 'Sign in to your account'}
          {mode === 'signup' && signupStep === 'details' && 'Create your account'}
          {mode === 'signup' && signupStep === 'otp' && 'Verify your email'}
          {mode === 'signup' && signupStep === 'password' && 'Set your password'}
          {mode === 'forgot' && forgotStep === 'email' && 'Reset your password'}
          {mode === 'forgot' && forgotStep === 'otp' && 'Verify recovery code'}
          {mode === 'forgot' && forgotStep === 'password' && 'Create a new password'}
        </h1>
        <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginTop: '6px', marginBottom: 0, lineHeight: 1.5 }}>
          {mode === 'login' && 'Use your password with email or username, or sign in via 6-digit email OTP.'}
          {mode === 'signup' && signupStep === 'details' && 'Enter your details and choose a unique username to receive an OTP.'}
          {mode === 'signup' && signupStep === 'otp' && `Enter the 6-digit verification code sent to ${signupEmail}.`}
          {mode === 'signup' && signupStep === 'password' && 'Choose a strong password (minimum 8 characters) to complete setup.'}
          {mode === 'forgot' && forgotStep === 'email' && 'Enter your registered email to receive a 6-digit recovery OTP.'}
          {mode === 'forgot' && forgotStep === 'otp' && `Enter the 6-digit code sent to ${forgotEmail}.`}
          {mode === 'forgot' && forgotStep === 'password' && 'Enter your new password below. You will be signed in immediately.'}
        </p>
      </div>

      {/* Inline Feedback Banners */}
      {errorMessage && (
        <div
          role="alert"
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '10px',
            padding: '12px 14px',
            background: 'var(--bg-brass-tint)',
            border: '1px solid var(--border-brass)',
            borderRadius: 'var(--radius-md)',
            color: 'var(--navy)',
            fontSize: '13.5px',
            lineHeight: 1.45,
            marginBottom: '18px'
          }}
        >
          <AlertCircle size={16} color="var(--navy)" style={{ flexShrink: 0, marginTop: '2px' }} />
          <span>{errorMessage}</span>
        </div>
      )}

      {successMessage && (
        <div
          role="status"
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '10px',
            padding: '12px 14px',
            background: 'var(--bg-tint-subtle)',
            border: '1px solid var(--border-brass)',
            borderRadius: 'var(--radius-md)',
            color: 'var(--navy)',
            fontSize: '13.5px',
            lineHeight: 1.45,
            marginBottom: '18px'
          }}
        >
          <CheckCircle2 size={16} color="var(--brass)" style={{ flexShrink: 0, marginTop: '2px' }} />
          <span>{successMessage}</span>
        </div>
      )}

      {/* ==================== LOGIN FLOW ==================== */}
      {mode === 'login' && (
        <div>
          {/* Method Tabs: Password vs Email OTP */}
          <div
            style={{
              display: 'flex',
              borderBottom: '1px solid var(--border-color)',
              marginBottom: '20px',
              gap: '4px'
            }}
          >
            <button
              type="button"
              onClick={() => {
                clearAlerts();
                setLoginTab('password');
              }}
              style={{
                flex: 1,
                padding: '10px 8px',
                background: 'none',
                border: 'none',
                borderBottom: loginTab === 'password' ? '2px solid var(--brass)' : '2px solid transparent',
                color: loginTab === 'password' ? 'var(--navy)' : 'var(--text-muted)',
                fontSize: '13.5px',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px'
              }}
            >
              <Lock size={14} color={loginTab === 'password' ? 'var(--brass)' : 'var(--text-muted)'} />
              <span>Password</span>
            </button>
            <button
              type="button"
              onClick={() => {
                clearAlerts();
                setLoginTab('otp');
                setLoginOtpStep('email');
              }}
              style={{
                flex: 1,
                padding: '10px 8px',
                background: 'none',
                border: 'none',
                borderBottom: loginTab === 'otp' ? '2px solid var(--brass)' : '2px solid transparent',
                color: loginTab === 'otp' ? 'var(--navy)' : 'var(--text-muted)',
                fontSize: '13.5px',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px'
              }}
            >
              <Mail size={14} color={loginTab === 'otp' ? 'var(--brass)' : 'var(--text-muted)'} />
              <span>Email OTP</span>
            </button>
          </div>

          {loginTab === 'password' ? (
            <form onSubmit={handlePasswordLogin} noValidate>
              <div style={{ marginBottom: '16px' }}>
                <label htmlFor="login-identifier" style={labelStyle}>
                  Email or Username
                </label>
                <input
                  id="login-identifier"
                  type="text"
                  autoComplete="username"
                  required
                  placeholder="name@example.com or username"
                  value={loginIdentifier}
                  onChange={(e) => setLoginIdentifier(e.target.value)}
                  style={fieldStyle}
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <label htmlFor="login-password" style={{ ...labelStyle, marginBottom: 0 }}>
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => switchMode('forgot')}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      fontSize: '12.5px',
                      fontWeight: 600,
                      color: 'var(--navy)',
                      textDecoration: 'underline',
                      textDecorationColor: 'var(--brass)',
                      textUnderlineOffset: '3px',
                      cursor: 'pointer'
                    }}
                  >
                    Forgot password?
                  </button>
                </div>

                <div style={{ position: 'relative' }}>
                  <input
                    id="login-password"
                    type={showLoginPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    placeholder="Enter your password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    style={{ ...fieldStyle, paddingRight: '42px' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowLoginPassword(!showLoginPassword)}
                    aria-label={showLoginPassword ? 'Hide password' : 'Show password'}
                    style={{
                      position: 'absolute',
                      right: '10px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      color: 'var(--navy)',
                      cursor: 'pointer',
                      padding: '4px',
                      display: 'flex',
                      alignItems: 'center'
                    }}
                  >
                    {showLoginPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary"
                style={{ width: '100%', padding: '12px 16px', fontSize: '15px', fontWeight: 600 }}
              >
                {renderLoadingButtonContent('Sign In', 'Signing in...')}
              </button>
            </form>
          ) : loginOtpStep === 'email' ? (
            <form onSubmit={handleSendLoginOtp} noValidate>
              <div style={{ marginBottom: '20px' }}>
                <label htmlFor="login-otp-email" style={labelStyle}>
                  Registered Email Address
                </label>
                <input
                  id="login-otp-email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="name@example.com"
                  value={loginOtpEmail}
                  onChange={(e) => setLoginOtpEmail(e.target.value)}
                  style={fieldStyle}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary"
                style={{ width: '100%', padding: '12px 16px', fontSize: '15px', fontWeight: 600 }}
              >
                {renderLoadingButtonContent('Send 6-Digit Code', 'Sending code...')}
              </button>
            </form>
          ) : (
            <div>
              <form onSubmit={handleVerifyLoginOtp}>
                <OtpInput
                  value={loginOtpDigits}
                  onChange={setLoginOtpDigits}
                  onComplete={(code) => handleVerifyLoginOtp(null, code)}
                  disabled={isSubmitting}
                />

                <button
                  type="submit"
                  disabled={isSubmitting || loginOtpDigits.some((d) => d === '')}
                  className="btn btn-primary"
                  style={{ width: '100%', padding: '12px 16px', fontSize: '15px', fontWeight: 600, marginTop: '8px' }}
                >
                  {renderLoadingButtonContent('Verify & Sign In', 'Verifying...')}
                </button>
              </form>

              <div style={{ marginTop: '18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px' }}>
                <button
                  type="button"
                  onClick={() => {
                    clearAlerts();
                    setLoginOtpStep('email');
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: 0
                  }}
                >
                  <ArrowLeft size={14} /> Change email
                </button>

                {cooldown > 0 ? (
                  <span style={{ color: 'var(--navy)', fontWeight: 600 }}>Resend in {cooldown}s</span>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleSendLoginOtp()}
                    disabled={isSubmitting}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--navy)',
                      fontWeight: 600,
                      textDecoration: 'underline',
                      textDecorationColor: 'var(--brass)',
                      textUnderlineOffset: '3px',
                      cursor: 'pointer',
                      padding: 0
                    }}
                  >
                    Resend Code
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ==================== SIGNUP FLOW ==================== */}
      {mode === 'signup' && (
        <div>
          {/* Minimal 3-step indicator */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '8px',
              marginBottom: '20px'
            }}
          >
            {[
              { key: 'details', num: '1', label: 'Details' },
              { key: 'otp', num: '2', label: 'Verify OTP' },
              { key: 'password', num: '3', label: 'Password' }
            ].map((stepItem, idx) => {
              const currentIdx = signupStep === 'details' ? 0 : signupStep === 'otp' ? 1 : 2;
              const isActive = idx === currentIdx;
              const isDone = idx < currentIdx;
              return (
                <div
                  key={stepItem.key}
                  style={{
                    padding: '7px 8px',
                    borderRadius: 'var(--radius-sm)',
                    border: isActive ? '1px solid var(--brass)' : '1px solid var(--border-color)',
                    background: isActive ? 'var(--navy)' : isDone ? 'var(--bg-tint-subtle)' : 'var(--white)',
                    color: isActive ? 'var(--white)' : 'var(--navy)',
                    fontSize: '12px',
                    fontWeight: 600,
                    textAlign: 'center'
                  }}
                >
                  {stepItem.num}. {stepItem.label}
                </div>
              );
            })}
          </div>

          {signupStep === 'details' && (
            <form onSubmit={handleSendSignupOtp} noValidate>
              <div style={{ marginBottom: '14px' }}>
                <label htmlFor="signup-fullname" style={labelStyle}>
                  Full Name *
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    id="signup-fullname"
                    type="text"
                    required
                    placeholder="e.g. Arjun Verma"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    style={fieldStyle}
                  />
                </div>
              </div>

              <div style={{ marginBottom: '14px' }}>
                <label htmlFor="signup-email" style={labelStyle}>
                  Email Address *
                </label>
                <input
                  id="signup-email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="name@example.com"
                  value={signupEmail}
                  onChange={(e) => setSignupEmail(e.target.value)}
                  style={fieldStyle}
                />
              </div>

              <div style={{ marginBottom: '14px' }}>
                <label htmlFor="signup-username" style={labelStyle}>
                  Username * <span style={{ fontWeight: 400, color: 'var(--text-muted)' }}>(lowercase, unique)</span>
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    id="signup-username"
                    type="text"
                    autoComplete="off"
                    required
                    placeholder="e.g. arjun_verma"
                    value={username}
                    onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ''))}
                    style={{ ...fieldStyle, paddingLeft: '34px' }}
                  />
                  <User
                    size={15}
                    color="var(--text-muted)"
                    style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label htmlFor="signup-state" style={labelStyle}>
                  State / Union Territory *
                </label>
                <div style={{ position: 'relative' }}>
                  <select
                    id="signup-state"
                    required
                    value={selectedState}
                    onChange={(e) => setSelectedState(e.target.value)}
                    style={{
                      ...fieldStyle,
                      paddingLeft: '34px',
                      color: selectedState ? 'var(--navy)' : 'var(--text-muted)',
                      cursor: 'pointer'
                    }}
                  >
                    <option value="">Select Indian State / UT (28 States + 8 UTs)</option>
                    <optgroup label="States (28)">
                      {INDIAN_STATES.map((s) => (
                        <option key={s.code} value={s.name}>
                          {s.name} ({s.code})
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Union Territories (8)">
                      {UNION_TERRITORIES.map((s) => (
                        <option key={s.code} value={s.name}>
                          {s.name} ({s.code})
                        </option>
                      ))}
                    </optgroup>
                  </select>
                  <MapPin
                    size={15}
                    color="var(--brass)"
                    style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary"
                style={{ width: '100%', padding: '12px 16px', fontSize: '15px', fontWeight: 600 }}
              >
                {renderLoadingButtonContent('Send 6-Digit Verification Code', 'Checking username & sending OTP...')}
              </button>
            </form>
          )}

          {signupStep === 'otp' && (
            <div>
              <form onSubmit={handleVerifySignupOtp}>
                <OtpInput
                  value={signupOtpDigits}
                  onChange={setSignupOtpDigits}
                  onComplete={(code) => handleVerifySignupOtp(null, code)}
                  disabled={isSubmitting}
                />

                <button
                  type="submit"
                  disabled={isSubmitting || signupOtpDigits.some((d) => d === '')}
                  className="btn btn-primary"
                  style={{ width: '100%', padding: '12px 16px', fontSize: '15px', fontWeight: 600, marginTop: '8px' }}
                >
                  {renderLoadingButtonContent('Verify Email Code', 'Verifying code...')}
                </button>
              </form>

              <div style={{ marginTop: '18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px' }}>
                <button
                  type="button"
                  onClick={() => {
                    clearAlerts();
                    midFlowRef.current = false;
                    setSignupStep('details');
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: 0
                  }}
                >
                  <ArrowLeft size={14} /> Edit details
                </button>

                {cooldown > 0 ? (
                  <span style={{ color: 'var(--navy)', fontWeight: 600 }}>Resend in {cooldown}s</span>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleSendSignupOtp()}
                    disabled={isSubmitting}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--navy)',
                      fontWeight: 600,
                      textDecoration: 'underline',
                      textDecorationColor: 'var(--brass)',
                      textUnderlineOffset: '3px',
                      cursor: 'pointer',
                      padding: 0
                    }}
                  >
                    Resend Code
                  </button>
                )}
              </div>
            </div>
          )}

          {signupStep === 'password' && (
            <form onSubmit={handleCompleteSignup} noValidate>
              <div style={{ marginBottom: '14px' }}>
                <label htmlFor="signup-password" style={labelStyle}>
                  Create Password *
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    id="signup-password"
                    type={showSignupPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    required
                    placeholder="Minimum 8 characters"
                    value={signupPassword}
                    onChange={(e) => setSignupPassword(e.target.value)}
                    style={{ ...fieldStyle, paddingRight: '42px' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowSignupPassword(!showSignupPassword)}
                    aria-label={showSignupPassword ? 'Hide password' : 'Show password'}
                    style={{
                      position: 'absolute',
                      right: '10px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      color: 'var(--navy)',
                      cursor: 'pointer',
                      padding: '4px',
                      display: 'flex',
                      alignItems: 'center'
                    }}
                  >
                    {showSignupPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
                <PasswordStrengthIndicator password={signupPassword} />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label htmlFor="signup-confirm-password" style={labelStyle}>
                  Confirm Password *
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    id="signup-confirm-password"
                    type={showSignupConfirm ? 'text' : 'password'}
                    autoComplete="new-password"
                    required
                    placeholder="Re-enter password"
                    value={signupConfirmPassword}
                    onChange={(e) => setSignupConfirmPassword(e.target.value)}
                    style={{ ...fieldStyle, paddingRight: '42px' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowSignupConfirm(!showSignupConfirm)}
                    aria-label={showSignupConfirm ? 'Hide confirm password' : 'Show confirm password'}
                    style={{
                      position: 'absolute',
                      right: '10px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      color: 'var(--navy)',
                      cursor: 'pointer',
                      padding: '4px',
                      display: 'flex',
                      alignItems: 'center'
                    }}
                  >
                    {showSignupConfirm ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary"
                style={{ width: '100%', padding: '12px 16px', fontSize: '15px', fontWeight: 600 }}
              >
                {renderLoadingButtonContent('Create Account', 'Completing registration...')}
              </button>
            </form>
          )}
        </div>
      )}

      {/* ==================== FORGOT PASSWORD FLOW ==================== */}
      {mode === 'forgot' && (
        <div>
          {forgotStep === 'email' && (
            <form onSubmit={handleSendForgotOtp} noValidate>
              <div style={{ marginBottom: '20px' }}>
                <label htmlFor="forgot-email" style={labelStyle}>
                  Registered Email Address
                </label>
                <input
                  id="forgot-email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="name@example.com"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  style={fieldStyle}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary"
                style={{ width: '100%', padding: '12px 16px', fontSize: '15px', fontWeight: 600 }}
              >
                {renderLoadingButtonContent('Send Recovery Code', 'Sending code...')}
              </button>

              <div style={{ marginTop: '18px', textAlign: 'center' }}>
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--navy)',
                    fontSize: '13.5px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <ArrowLeft size={14} /> Back to Sign In
                </button>
              </div>
            </form>
          )}

          {forgotStep === 'otp' && (
            <div>
              <form onSubmit={handleVerifyForgotOtp}>
                <OtpInput
                  value={forgotOtpDigits}
                  onChange={setForgotOtpDigits}
                  onComplete={(code) => handleVerifyForgotOtp(null, code)}
                  disabled={isSubmitting}
                />

                <button
                  type="submit"
                  disabled={isSubmitting || forgotOtpDigits.some((d) => d === '')}
                  className="btn btn-primary"
                  style={{ width: '100%', padding: '12px 16px', fontSize: '15px', fontWeight: 600, marginTop: '8px' }}
                >
                  {renderLoadingButtonContent('Verify Recovery Code', 'Verifying...')}
                </button>
              </form>

              <div style={{ marginTop: '18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px' }}>
                <button
                  type="button"
                  onClick={() => {
                    clearAlerts();
                    setForgotStep('email');
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: 0
                  }}
                >
                  <ArrowLeft size={14} /> Change email
                </button>

                {cooldown > 0 ? (
                  <span style={{ color: 'var(--navy)', fontWeight: 600 }}>Resend in {cooldown}s</span>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleSendForgotOtp()}
                    disabled={isSubmitting}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--navy)',
                      fontWeight: 600,
                      textDecoration: 'underline',
                      textDecorationColor: 'var(--brass)',
                      textUnderlineOffset: '3px',
                      cursor: 'pointer',
                      padding: 0
                    }}
                  >
                    Resend Code
                  </button>
                )}
              </div>
            </div>
          )}

          {forgotStep === 'password' && (
            <form onSubmit={handleResetForgotPassword} noValidate>
              <div style={{ marginBottom: '14px' }}>
                <label htmlFor="forgot-new-password" style={labelStyle}>
                  New Password *
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    id="forgot-new-password"
                    type={showForgotPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    required
                    placeholder="Minimum 8 characters"
                    value={forgotPassword}
                    onChange={(e) => setForgotPassword(e.target.value)}
                    style={{ ...fieldStyle, paddingRight: '42px' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowForgotPassword(!showForgotPassword)}
                    aria-label={showForgotPassword ? 'Hide password' : 'Show password'}
                    style={{
                      position: 'absolute',
                      right: '10px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      color: 'var(--navy)',
                      cursor: 'pointer',
                      padding: '4px',
                      display: 'flex',
                      alignItems: 'center'
                    }}
                  >
                    {showForgotPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
                <PasswordStrengthIndicator password={forgotPassword} />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label htmlFor="forgot-confirm-password" style={labelStyle}>
                  Confirm New Password *
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    id="forgot-confirm-password"
                    type={showForgotConfirm ? 'text' : 'password'}
                    autoComplete="new-password"
                    required
                    placeholder="Re-enter new password"
                    value={forgotConfirmPassword}
                    onChange={(e) => setForgotConfirmPassword(e.target.value)}
                    style={{ ...fieldStyle, paddingRight: '42px' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowForgotConfirm(!showForgotConfirm)}
                    aria-label={showForgotConfirm ? 'Hide confirm password' : 'Show confirm password'}
                    style={{
                      position: 'absolute',
                      right: '10px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      color: 'var(--navy)',
                      cursor: 'pointer',
                      padding: '4px',
                      display: 'flex',
                      alignItems: 'center'
                    }}
                  >
                    {showForgotConfirm ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary"
                style={{ width: '100%', padding: '12px 16px', fontSize: '15px', fontWeight: 600 }}
              >
                {renderLoadingButtonContent('Update Password & Sign In', 'Updating password...')}
              </button>
            </form>
          )}
        </div>
      )}

      {/* Footer assurance */}
      <div
        style={{
          marginTop: '24px',
          paddingTop: '16px',
          borderTop: '1px solid var(--border-light)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          fontSize: '12px',
          color: 'var(--text-muted)'
        }}
      >
        <ShieldCheck size={15} color="var(--brass)" />
        <span>Protected by Supabase Auth & RERA-verified member registry</span>
      </div>
    </div>
  );

  if (isModal) {
    return authCardContent;
  }

  return (
    <div
      style={{
        minHeight: 'calc(100vh - 120px)',
        padding: 'clamp(28px, 5vw, 56px) 16px',
        background: 'var(--bg-tint-subtle)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <div
        className="auth-layout-grid"
        style={{
          width: '100%',
          maxWidth: '960px',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          border: '1px solid var(--border-color)',
          boxShadow: 'var(--shadow-lg)',
          background: 'var(--white)'
        }}
      >
        {/* Left Navy Editorial Brand Panel (Desktop) */}
        <aside
          className="auth-brand-panel"
          style={{
            background: 'var(--navy)',
            color: 'var(--white)',
            padding: '40px 36px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            borderRight: '3px solid var(--brass)'
          }}
        >
          <div>
            <div style={{ marginBottom: '28px' }}>
              <IndstateLogo height={40} isDark />
            </div>

            <div
              style={{
                width: '40px',
                height: '2px',
                background: 'var(--brass)',
                marginBottom: '18px'
              }}
            />

            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '28px',
                fontWeight: 500,
                lineHeight: 1.28,
                color: 'var(--white)',
                marginBottom: '14px'
              }}
            >
              Verified residential & commercial real estate across India.
            </h2>

            <p
              style={{
                fontSize: '14px',
                lineHeight: 1.65,
                color: 'var(--text-on-navy-muted)',
                marginBottom: '28px'
              }}
            >
              Access your saved state portfolio, shortlist RERA-registered developments, book private site visits, and message verified advisors.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', borderTop: '1px solid color-mix(in srgb, var(--white) 16%, transparent)', paddingTop: '22px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: 'var(--white)' }}>
              <ShieldCheck size={16} color="var(--brass)" />
              <span>28 States & 8 Union Territories covered</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: 'var(--white)' }}>
              <Lock size={16} color="var(--brass)" />
              <span>Persistent encrypted session & email OTP security</span>
            </div>
            <div style={{ fontSize: '12.5px', color: 'var(--text-on-navy-muted)', marginTop: '4px' }}>
              Member helpline: <strong style={{ color: 'var(--white)', fontWeight: 600 }}>+91 6207 211 360</strong>
            </div>
          </div>
        </aside>

        {/* Right Form Panel */}
        {authCardContent}
      </div>
    </div>
  );
}
