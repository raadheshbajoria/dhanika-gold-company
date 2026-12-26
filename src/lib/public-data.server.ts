import { createClient } from "@supabase/supabase-js";

import type { Database } from "@/integrations/supabase/types";
import { BACKEND_PUBLISHABLE_KEY, BACKEND_URL } from "./backend-config";

// Publishable-key client for public reads and visitor enquiry inserts; RLS applies as a signed-out visitor.
export function createPublicClient() {
  const url = BACKEND_URL;
  const key = BACKEND_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error("Backend is not configured");
  return createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
        h.set("apikey", key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });
}
