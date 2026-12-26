import { describe, expect, it } from "vitest";

import { applyServiceFee, estimateGoldValue } from "@/lib/gold";
import { enquirySchema } from "@/lib/enquiry-schema";

describe("estimateGoldValue", () => {
  it("values 24K gold at the full rate", () => {
    expect(estimateGoldValue(10, 24, 6000)).toBe(60000);
  });
  it("scales the value by purity", () => {
    expect(estimateGoldValue(10, 22, 6000)).toBe(55000);
    expect(estimateGoldValue(8, 18, 6000)).toBe(36000);
  });
  it("returns 0 for missing or invalid input", () => {
    expect(estimateGoldValue(0, 22, 6000)).toBe(0);
    expect(estimateGoldValue(10, 22, 0)).toBe(0);
    expect(estimateGoldValue(Number.NaN, 22, 6000)).toBe(0);
  });
});

describe("applyServiceFee", () => {
  it("deducts a 1% service fee from the gold value", () => {
    expect(applyServiceFee(60000)).toEqual({ fee: 600, net: 59400 });
  });
  it("charges nothing when there is no value", () => {
    expect(applyServiceFee(0)).toEqual({ fee: 0, net: 0 });
  });
});

describe("enquirySchema", () => {
  const valid = { name: "Asha", mobile: "98765 43210", service: "Gold buying", city: "Bengaluru", message: "" };
  it("accepts a complete enquiry and normalises the mobile number", () => {
    expect(enquirySchema.parse(valid).mobile).toBe("9876543210");
    expect(enquirySchema.parse({ ...valid, mobile: "+91 9876543210" }).mobile).toBe("9876543210");
  });
  it("rejects a bad mobile number, a missing name and an unknown service", () => {
    expect(enquirySchema.safeParse({ ...valid, mobile: "12345" }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...valid, name: " " }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...valid, service: "Loans" }).success).toBe(false);
  });
});
