module.exports = function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json({
    supabaseUrl: process.env.SUPABASE_URL || "",
    supabaseAnonKey: process.env.SUPABASE_ANON_KEY || "",
    supabaseBucket: process.env.SUPABASE_BUCKET || "gallery-images",
    supabaseTable: process.env.SUPABASE_TABLE || "gallery_entries"
  });
};
