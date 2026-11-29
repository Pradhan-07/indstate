// Canonical Supabase client lives in src/lib/supabase.js
export {
  supabase,
  isSupabaseConfigured,
  isDev,
  AUTH_MESSAGES,
  CONFIG_ERROR_MESSAGE,
  safeLogAuthError,
  classifyAuthError
} from './supabase.js';
