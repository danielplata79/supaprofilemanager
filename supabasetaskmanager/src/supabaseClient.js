import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabasePublisableKey = import.meta.env.VITE_SUPABASE_PUBLISABLE_KEY

export const supabase = createClient(supabaseUrl, supabasePublisableKey);
