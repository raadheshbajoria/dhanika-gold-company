import { describe, expect, it } from "vitest";

import { enquirySchema } from "@/lib/enquiry-schema";
import { ADMIN_SERVICE_OPTIONS, SERVICE_OPTIONS } from "@/lib/site";

const base = {
  name: "Asha Rao",
  mobile: "9876543210",
  city: "Bengaluru",
  message: "Testing service validation.",
};

describe("enquiry service options", () => {
  it("keeps the three active services in public SERVICE_OPTIONS and excludes Gold selling", () => {
    expect(SERVICE_OPTIONS).toEqual([
      "Gold buying",
      "Pledged gold release assistance",
      "Other gold-related service",
    ]);
    expect(SERVICE_OPTIONS).not.toContain("Gold selling");
  });

  it("keeps historical Gold selling supported in ADMIN_SERVICE_OPTIONS", () => {
    expect(ADMIN_SERVICE_OPTIONS).toContain("Gold selling");
  });

  it("rejects Gold selling in new enquiry submissions", () => {
    const result = enquirySchema.safeParse({ ...base, service: "Gold selling" });
    expect(result.success).toBe(false);
  });

  it("accepts each active service in new enquiry submissions", () => {
    for (const service of SERVICE_OPTIONS) {
      const result = enquirySchema.safeParse({ ...base, service });
      expect(result.success).toBe(true);
    }
  });
});
