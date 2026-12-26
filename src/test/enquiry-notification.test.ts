import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { sendEnquiryNotification } from "@/lib/enquiry-notification.server";

const sample = {
  id: "22222222-2222-4222-8222-222222222222",
  name: "Asha Rao",
  mobile: "9876543210",
  service: "Gold selling",
  city: "Bengaluru",
  message: "Testing direct Resend call.",
  submittedAt: new Date("2026-12-26T06:00:00Z"),
};

const originalResendKey = process.env["RESEND_API_KEY"];
const originalNotifyEmail = process.env["ENQUIRY_NOTIFY_EMAIL"];

beforeEach(() => {
  delete process.env["RESEND_API_KEY"];
  delete process.env["ENQUIRY_NOTIFY_EMAIL"];
});

afterEach(() => {
  if (originalResendKey === undefined) delete process.env["RESEND_API_KEY"];
  else process.env["RESEND_API_KEY"] = originalResendKey;
  if (originalNotifyEmail === undefined) delete process.env["ENQUIRY_NOTIFY_EMAIL"];
  else process.env["ENQUIRY_NOTIFY_EMAIL"] = originalNotifyEmail;
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("sendEnquiryNotification (direct Resend API)", () => {
  it("posts directly to api.resend.com with Bearer auth and Idempotency-Key", async () => {
    process.env["RESEND_API_KEY"] = "re_test_placeholder_only";
    process.env["ENQUIRY_NOTIFY_EMAIL"] = "dhanikagoldcompany@gmail.com";

    const fetchMock = vi.fn(async () => new Response(JSON.stringify({ id: "email-1" }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    vi.spyOn(console, "log").mockImplementation(() => {});

    const result = await sendEnquiryNotification(sample);

    expect(result).toEqual({ sent: true });
    expect(fetchMock).toHaveBeenCalledOnce();
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("https://api.resend.com/emails");
    const headers = new Headers(init.headers);
    expect(headers.get("Authorization")).toBe("Bearer re_test_placeholder_only");
    expect(headers.has("X-Connection-Api-Key")).toBe(false);
    expect(headers.get("Idempotency-Key")).toBe(`enquiry-notification-${sample.id}`);
    const body = JSON.parse(String(init.body)) as { to: string[]; subject: string; from: string };
    expect(body.to).toEqual(["dhanikagoldcompany@gmail.com"]);
    expect(body.subject).toBe("New enquiry: Gold selling — Asha Rao");
    expect(body.from).toBe("Dhanika Gold Company <onboarding@resend.dev>");
  });

  it("returns sent: false without throwing when RESEND_API_KEY is missing", async () => {
    process.env["ENQUIRY_NOTIFY_EMAIL"] = "dhanikagoldcompany@gmail.com";
    const errSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    const result = await sendEnquiryNotification(sample);

    expect(result).toEqual({ sent: false, reason: "RESEND_API_KEY is not configured" });
    expect(errSpy).toHaveBeenCalledOnce();
  });

  it("returns sent: false without throwing when Resend responds with an error", async () => {
    process.env["RESEND_API_KEY"] = "re_test_secret_should_not_log";
    process.env["ENQUIRY_NOTIFY_EMAIL"] = "dhanikagoldcompany@gmail.com";

    vi.stubGlobal("fetch", vi.fn(async () => new Response("Domain not verified", { status: 403 })));
    const errSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    const result = await sendEnquiryNotification(sample);

    expect(result.sent).toBe(false);
    if (!result.sent) {
      expect(result.reason).toContain("403");
      expect(result.reason).not.toContain("re_test_secret_should_not_log");
    }
    expect(String(errSpy.mock.calls[0]?.[0] ?? "")).not.toContain("re_test_secret_should_not_log");
  });
});
