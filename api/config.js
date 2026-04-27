function normalizeSupabaseUrl(input) {
  if (!input) {
    return "";
  }

  const value = String(input).trim();

  if (value.includes("/dashboard/project/")) {
    const match = value.match(/\/dashboard\/project\/([a-z0-9]+)/i);
    if (match && match[1]) {
      return "https://" + match[1] + ".supabase.co";
    }
  }

  try {
    const parsed = new URL(value);
    if (parsed.hostname === "supabase.com") {
      return "";
    }
    return parsed.origin;
  } catch (error) {
    return value;
  }
}

module.exports = function handler(req, res) {
  const rawUrl = process.env.SUPABASE_URL || "";

  res.setHeader("Cache-Control", "no-store");
  res.status(200).json({
    supabaseUrl: normalizeSupabaseUrl(rawUrl),
    supabaseAnonKey: process.env.SUPABASE_ANON_KEY || "",
    supabaseBucket: process.env.SUPABASE_BUCKET || "gallery-images",
    supabaseTable: process.env.SUPABASE_TABLE || "gallery_entries"
  });
};