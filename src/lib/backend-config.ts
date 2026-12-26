// Public Supabase connection details loaded from environment variables.
// Only use the publishable key here — never a service-role or secret key.

function readEnv(viteKey: "VITE_SUPABASE_URL" | "VITE_SUPABASE_PUBLISHABLE_KEY", serverKey: "SUPABASE_URL" | "SUPABASE_PUBLISHABLE_KEY"): string {
  const fromVite = import.meta.env[viteKey] as string | undefined;
  if (typeof fromVite === "string" && fromVite.trim() !== "") return fromVite.trim();

  if (typeof process !== "undefined" && typeof process.env !== "undefined") {
    const fromProcess = process.env[viteKey] ?? process.env[serverKey];
    if (typeof fromProcess === "string" && fromProcess.trim() !== "") return fromProcess.trim();
  }

  return "";
}

export const BACKEND_URL = readEnv("VITE_SUPABASE_URL", "SUPABASE_URL");
export const BACKEND_PUBLISHABLE_KEY = readEnv("VITE_SUPABASE_PUBLISHABLE_KEY", "SUPABASE_PUBLISHABLE_KEY");

if (!BACKEND_URL || !BACKEND_PUBLISHABLE_KEY) {
  const missing = [
    ...(!BACKEND_URL ? ["VITE_SUPABASE_URL"] : []),
    ...(!BACKEND_PUBLISHABLE_KEY ? ["VITE_SUPABASE_PUBLISHABLE_KEY"] : []),
  ];
  throw new Error(
    `Missing Supabase environment variable(s): ${missing.join(", ")}. Set them in .env or your host's environment variables.`,
  );
}
