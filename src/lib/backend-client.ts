import { createClient } from "@supabase/supabase-js";

import type { Database } from "@/integrations/supabase/types";
import { BACKEND_PUBLISHABLE_KEY, BACKEND_URL } from "./backend-config";

function createBackendClient() {
  return createClient<Database>(BACKEND_URL, BACKEND_PUBLISHABLE_KEY, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(input instanceof Request ? input.headers : undefined);
        new Headers(init?.headers).forEach((value, key) => headers.set(key, value));
        if (headers.get("Authorization") === `Bearer ${BACKEND_PUBLISHABLE_KEY}`) {
          headers.delete("Authorization");
        }
        headers.set("apikey", BACKEND_PUBLISHABLE_KEY);
        return fetch(input, { ...init, headers });
      },
    },
  });
}

// Lazy initialization avoids browser-storage access during module evaluation.
let client: ReturnType<typeof createBackendClient> | undefined;
export const supabase = new Proxy({} as ReturnType<typeof createBackendClient>, {
  get(_, property, receiver) {
    client ??= createBackendClient();
    return Reflect.get(client, property, receiver);
  },
});