import { createClient } from '@supabase/supabase-js';
const env = (import.meta as any).env;
export const ADMIN_EMAIL = (env.VITE_ADMIN_EMAIL || 'admin@solstice.com.ng').toLowerCase();
export const supabase = env.VITE_SUPABASE_URL && env.VITE_SUPABASE_ANON_KEY ? createClient(env.VITE_SUPABASE_URL, env.VITE_SUPABASE_ANON_KEY) : null;
export function requireSupabase() { if (!supabase) throw new Error('Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.local.'); return supabase; }
