// Isi dengan Project URL dan anon/publishable key dari Supabase.
// Aman untuk frontend jika RLS dan policy database dikonfigurasi dengan benar.
// JANGAN pernah menaruh service_role key di file ini.
window.UNDGRND_SUPABASE_CONFIG = {
  url: 'https://PROJECT-REF.supabase.co',
  anonKey: 'SUPABASE_ANON_OR_PUBLISHABLE_KEY'
};

(function () {
  const cfg = window.UNDGRND_SUPABASE_CONFIG;
  if (!window.supabase || !cfg.url || cfg.url.includes('PROJECT-REF') ||
      !cfg.anonKey || cfg.anonKey.includes('SUPABASE_ANON')) {
    window.undrgrndSupabase = null;
    return;
  }
  window.undrgrndSupabase = window.supabase.createClient(cfg.url, cfg.anonKey, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
  });
})();