
const SUPABASE_URL = "https://xgdiotthwjvyrfmkjekc.supabase.co";

const SUPABASE_ANON_KEY = "sb_publishable_8QmGlpDszGBtAp4TCN-VXg_pK2SUD6X";

const db = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY,
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
      storage: window.localStorage
    }
  }
);

