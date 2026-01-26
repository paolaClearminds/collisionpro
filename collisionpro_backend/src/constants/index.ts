export const SUPABASE_CONFIG = {
  URL: process.env.SUPABASE_URL || '',
  ANON_KEY: process.env.SUPABASE_ANON_KEY || '',
  SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY || '',
  DB_PASSWORD: process.env.SUPABASE_DB_PASSWORD || '',
} as const;

