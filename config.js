// GROVIA configuration. Paste your Supabase Project URL and anon/public key here.
// Never put a Supabase service_role key in browser code.
window.GROVIA_CONFIG = {
  SUPABASE_URL: "PASTE_YOUR_SUPABASE_PROJECT_URL_HERE",
  SUPABASE_ANON_KEY: "PASTE_YOUR_SUPABASE_ANON_KEY_HERE",
  WHATSAPP_NUMBER: "91XXXXXXXXXX" // Replace with shopkeeper's WhatsApp number, country code included, no + sign.
};
window.groviaSupabase = null;
if (window.supabase && window.GROVIA_CONFIG.SUPABASE_URL.startsWith("https://") &&
    !window.GROVIA_CONFIG.SUPABASE_ANON_KEY.startsWith("PASTE_")) {
  window.groviaSupabase = window.supabase.createClient(
    window.GROVIA_CONFIG.SUPABASE_URL, window.GROVIA_CONFIG.SUPABASE_ANON_KEY
  );
}