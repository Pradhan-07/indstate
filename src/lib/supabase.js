import { createClient } from '@supabase/supabase-js';

const supabaseUrl = String(import.meta.env.VITE_SUPABASE_URL || '').trim();
const supabaseAnonKey = String(import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();

export const isDev =
  (typeof import.meta !== 'undefined' && import.meta.env && Boolean(import.meta.env.DEV)) ||
  (typeof process !== 'undefined' && process.env && process.env.NODE_ENV !== 'production');

export const AUTH_MESSAGES = {
  CONFIG_MISSING: isDev
    ? 'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.local and restart the dev server.'
    : 'Authentication service is not configured. Please contact support.',
  INVALID_CREDENTIALS: 'Wrong password or account credentials. Please check and try again.',
  USER_NOT_FOUND_OTP: 'No account found with this email address. Please sign up first.',
  TOKEN_EXPIRED: 'This verification code has expired. Please request a new OTP.',
  TOKEN_INVALID: 'Invalid verification code. Please check the 6 digits and try again.',
  USER_EXISTS: 'This email is already registered. Please sign in instead.',
  USERNAME_TAKEN: 'This username is already taken. Please choose another.',
  RATE_LIMITED: 'Please wait a minute and try again',
  NETWORK_FAILURE: 'Network error. Please check your internet connection and try again.',
  SERVICE_UNAVAILABLE: 'Authentication service is temporarily unavailable. Please try again shortly.',
  INVALID_EMAIL: 'Please enter a valid email address.',
  WEAK_PASSWORD: 'Password must be at least 8 characters long.',
  STATE_REQUIRED: 'State is required. Please select your Indian State or Union Territory.',
  UNKNOWN: 'Something went wrong. Please try again.'
};

export const CONFIG_ERROR_MESSAGE = AUTH_MESSAGES.CONFIG_MISSING;

/**
 * Safely logs operational auth errors in development without exposing secrets, passwords, or OTPs.
 */
export function safeLogAuthError(operation, err) {
  if (isDev && typeof console !== 'undefined' && console.error) {
    const status = err?.status || err?.statusCode || (err?.code ? String(err.code) : undefined);
    const code = err?.code || err?.error_code;
    const message = err?.message || (typeof err === 'string' ? err : 'Unknown error');
    console.error(`[INDSTATE Auth - ${operation}]`, { operation, status, code, message });
  }
}

/**
 * Maps Supabase and network errors into friendly user-facing messages.
 */
export function classifyAuthError(err, operation = 'auth') {
  if (!err) return '';
  safeLogAuthError(operation, err);

  const raw = typeof err === 'string' ? err : err.message || err.error_description || '';
  const message = raw.toLowerCase();
  const code = String(err?.code || err?.error_code || '').toLowerCase();
  const status = Number(err?.status || err?.statusCode || 0);

  if (
    message.includes('not configured') ||
    message.includes('configuration is missing') ||
    message.includes('missing supabase') ||
    message.includes('placeholder')
  ) {
    return AUTH_MESSAGES.CONFIG_MISSING;
  }

  // Rate limits (429, GoTrue cooldown messages, over_email_send_rate_limit)
  if (
    status === 429 ||
    code.includes('rate_limit') ||
    message.includes('over_email_send_rate_limit') ||
    message.includes('over_sms_send_rate_limit') ||
    message.includes('rate limit') ||
    message.includes('too many') ||
    message.includes('for security purposes, you can only request this after')
  ) {
    return AUTH_MESSAGES.RATE_LIMITED;
  }

  // Network / fetch errors
  if (
    message.includes('failed to fetch') ||
    message.includes('networkerror') ||
    message.includes('network request failed') ||
    message.includes('load failed') ||
    message.includes('connection refused') ||
    message.includes('err_internet_disconnected') ||
    (err?.name === 'TypeError' && message.includes('fetch'))
  ) {
    return AUTH_MESSAGES.NETWORK_FAILURE;
  }

  // Wrong password / invalid login credentials
  if (
    code === 'invalid_credentials' ||
    message.includes('invalid login credentials') ||
    message.includes('invalid credentials') ||
    message.includes('invalid_grant')
  ) {
    return AUTH_MESSAGES.INVALID_CREDENTIALS;
  }

  // OTP Login for non-existent user (shouldCreateUser: false)
  if (
    code === 'otp_disabled' ||
    message.includes('signups not allowed for otp') ||
    message.includes('user not found')
  ) {
    return AUTH_MESSAGES.USER_NOT_FOUND_OTP;
  }

  // Expired OTP / Token
  if (
    code === 'otp_expired' ||
    message.includes('token has expired') ||
    message.includes('otp expired') ||
    message.includes('expired')
  ) {
    return AUTH_MESSAGES.TOKEN_EXPIRED;
  }

  // Invalid OTP / Token
  if (
    message.includes('token is invalid') ||
    message.includes('invalid token') ||
    message.includes('invalid otp') ||
    message.includes('bad code') ||
    ((operation.includes('verify') || operation.includes('Otp')) && (status === 400 || status === 401 || status === 403))
  ) {
    return AUTH_MESSAGES.TOKEN_INVALID;
  }

  // Email already registered
  if (
    code === 'email_exists' ||
    code === 'user_already_exists' ||
    message.includes('user already registered') ||
    message.includes('already been registered') ||
    message.includes('already exists')
  ) {
    return AUTH_MESSAGES.USER_EXISTS;
  }

  // Missing database table / RPC function (SQL setup not run yet)
  if (
    code === 'pgrst202' ||
    code === '42p01' ||
    code === '42883' ||
    message.includes('schema cache') ||
    message.includes('does not exist')
  ) {
    return 'Database setup incomplete. Run the profiles table & get_email_by_username SQL in Supabase SQL Editor.';
  }

  // Postgres unique username violation
  if (code === '23505' || message.includes('duplicate key')) {
    return AUTH_MESSAGES.USERNAME_TAKEN;
  }

  // Invalid email
  if (message.includes('unable to validate email') || message.includes('invalid email')) {
    return AUTH_MESSAGES.INVALID_EMAIL;
  }

  // Password policy
  if (message.includes('password should be') || message.includes('weak password')) {
    return AUTH_MESSAGES.WEAK_PASSWORD;
  }

  if (status >= 500 || message.includes('service unavailable') || message.includes('server error')) {
    return AUTH_MESSAGES.SERVICE_UNAVAILABLE;
  }

  if (raw && !raw.includes('{') && raw.length < 140 && !message.includes('error:')) {
    return raw;
  }

  return AUTH_MESSAGES.UNKNOWN;
}

/**
 * Checks that VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are populated and valid.
 */
export const isSupabaseConfigured = () => {
  if (!supabaseUrl || !supabaseAnonKey) return false;
  if (supabaseUrl.includes('YOUR_') || supabaseUrl.includes('placeholder')) return false;
  if (supabaseAnonKey.includes('YOUR_') || supabaseAnonKey.includes('placeholder')) return false;
  return supabaseUrl.startsWith('https://') || supabaseUrl.startsWith('http://');
};

const activeUrl = isSupabaseConfigured() ? supabaseUrl : 'https://placeholder.supabase.co';
const activeKey = isSupabaseConfigured() ? supabaseAnonKey : 'placeholder-anon-key';

function createSupabaseSingleton() {
  const options = {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: false
    }
  };

  if (typeof globalThis !== 'undefined') {
    if (!globalThis.__INDSTATE_SUPABASE_CLIENT__) {
      globalThis.__INDSTATE_SUPABASE_CLIENT__ = createClient(activeUrl, activeKey, options);
    }
    return globalThis.__INDSTATE_SUPABASE_CLIENT__;
  }

  return createClient(activeUrl, activeKey, options);
}

export const supabase = createSupabaseSingleton();
