import { z } from "zod";

import { SERVICE_OPTIONS } from "./site";

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100, "Name is too long"),
  mobile: z
    .string()
    .transform((v) => v.replace(/[\s-]/g, "").replace(/^(\+91|0)/, ""))
    .pipe(z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number")),
  service: z.enum(SERVICE_OPTIONS, { message: "Please choose a service" }),
  city: z.string().trim().min(2, "Please enter your city").max(80, "City is too long"),
  message: z.string().trim().max(1000, "Message must be under 1000 characters"),
});

export type EnquiryInput = z.input<typeof enquirySchema>;
