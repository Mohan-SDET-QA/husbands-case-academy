/* Site configuration. Fill these in after creating your Supabase project (see docs/SETUP.md).
   The anon key is designed to be public: the database's row level security rules protect the data.
   Never put the service_role key here. Leave both blank to run in guest mode (no accounts). */
window.APP_CONFIG = {
  supabaseUrl: '',        // e.g. 'https://abcdefghijklmnop.supabase.co'
  supabaseAnonKey: '',    // Project settings → API → anon public key
  googleSignIn: false,    // set true after enabling the Google provider in Supabase Auth
  siteName: "Husband's case academy",
  contactEmail: '',       // shown on the privacy page for data requests and corrections
  repoUrl: 'https://github.com/Mohan-SDET-QA/husbands-case-academy'             // e.g. 'https://github.com/<you>/husbands-case-academy'
};
