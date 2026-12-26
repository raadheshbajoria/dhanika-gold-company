import { afterEach, describe, expect, it, vi } from "vitest";

import { supabase } from "@/lib/backend-client";
import { BACKEND_PUBLISHABLE_KEY, BACKEND_URL } from "@/lib/backend-config";
import { createPublicClient } from "@/lib/public-data.server";

afterEach(() => vi.unstubAllGlobals());

describe("owner-managed backend connection", () => {
  it.each([
    ["browser", () => supabase],
    ["public server", createPublicClient],
  ] as const)("uses the new project and opaque-key headers for the %s client", async (_, getClient) => {
    const request = vi.fn(async () => new Response("[]", {
      status: 200,
      headers: { "content-type": "application/json" },
    }));
    vi.stubGlobal("fetch", request);

    const result = await getClient().from("site_settings").select("gold_rate_24k");
    expect(result.error).toBeNull();
    expect(request).toHaveBeenCalledOnce();
    const [url, options] = request.mock.calls[0] as unknown as [string, RequestInit];
    expect(new URL(url).origin).toBe("https://iljlprsjfezoqlvekaof.supabase.co");
    expect(BACKEND_URL).toBe(new URL(url).origin);
    const headers = new Headers(options.headers);
    expect(headers.get("apikey") === BACKEND_PUBLISHABLE_KEY).toBe(true);
    expect(headers.has("Authorization")).toBe(false);
  });
});