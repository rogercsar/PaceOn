import { createClient } from '@supabase/supabase-js';

const env = (import.meta as any).env || process.env || {};

const supabaseUrl = env.VITE_SUPABASE_URL || env.SUPABASE_URL || 'https://hvkaxqbkvzegiuyzwghf.supabase.co';
const supabaseAnonKey = env.VITE_SUPABASE_ANON_KEY || env.SUPABASE_ANON_KEY || 'sb_publishable_IDI5Q-DfMIW0qxIvwKLOOA_Vf4B8X9I';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
