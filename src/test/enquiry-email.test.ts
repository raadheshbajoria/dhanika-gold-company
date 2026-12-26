import { describe, expect, it } from "vitest";

import { buildEnquiryEmail } from "@/lib/enquiry-email";

const base = {
  id: "11111111-1111-4111-8111-111111111111",
  name: "Asha Rao",
  mobile: "9876543210",
  service: "Sell Gold",
  city: "Bengaluru",
  message: "I have 20 g of bangles.",
  submittedAt: new Date("2026-12-16T18:29:00Z"),
};

describe("enquiry notification email", () => {
  it("includes name, phone, service, message and the submission date and time in IST", () => {
    const { subject, html, text } = buildEnquiryEmail(base);
    expect(subject).toBe("New enquiry: Sell Gold — Asha Rao");
    for (const body of [html, text]) {
      expect(body).toContain("Asha Rao");
      expect(body).toContain("+91 9876543210");
      expect(body).toContain("Sell Gold");
      expect(body).toContain("I have 20 g of bangles.");
      expect(body).toMatch(/16 Dec 2026, 11:59 pm IST/i);
    }
  });

  it("shows the email only when one was provided", () => {
    expect(buildEnquiryEmail(base).text).not.toContain("Email:");
    expect(buildEnquiryEmail({ ...base, email: "asha@example.com" }).text).toContain("Email: asha@example.com");
  });

  it("escapes customer text so it cannot inject HTML", () => {
    const { html } = buildEnquiryEmail({ ...base, message: '<script>alert("x")</script>' });
    expect(html).not.toContain("<script>");
    expect(html).toContain("&lt;script&gt;");
  });
});
