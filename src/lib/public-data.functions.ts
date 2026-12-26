import { createServerFn } from "@tanstack/react-start";

import { sendEnquiryNotification } from "./enquiry-notification.server";
import { enquirySchema } from "./enquiry-schema";
import { createPublicClient } from "./public-data.server";

export type PublicOffice = {
  id: string;
  name: string;
  address: string;
  phone: string;
  opening_hours: string;
  maps_url: string;
};

export type SiteData = { goldRate: number | null; rateUpdatedAt: string | null; office: PublicOffice | null };

export const getSiteData = createServerFn({ method: "GET" }).handler(async (): Promise<SiteData> => {
  try {
    const supabase = createPublicClient();
    const [settings, office] = await Promise.all([
      supabase.from("site_settings").select("gold_rate_24k, updated_at").maybeSingle(),
      supabase
        .from("branches")
        // One office: the first visible row of the existing table.
        .select("id, name, address, phone, opening_hours, maps_url")
        .eq("is_active", true)
        .order("sort_order")
        .order("name")
        .limit(1)
        .maybeSingle(),
    ]);
    if (settings.error) console.error(settings.error);
    if (office.error) console.error(office.error);
    const rate = settings.data?.gold_rate_24k;
    return {
      goldRate: rate == null ? null : Number(rate),
      rateUpdatedAt: rate == null ? null : (settings.data?.updated_at ?? null),
      office: office.data ?? null,
    };
  } catch (error) {
    console.error(error);
    return { goldRate: null, rateUpdatedAt: null, office: null };
  }
});

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((d) => enquirySchema.parse(d))
  .handler(async ({ data }) => {
    const supabase = createPublicClient();
    // The id is made here because visitors may insert but not read rows back.
    const id = crypto.randomUUID();
    const submittedAt = new Date();
    const { error } = await supabase.from("enquiries").insert({
      id,
      name: data.name,
      mobile: data.mobile,
      service: data.service,
      city: data.city,
      message: data.message,
    });
    if (error) {
      console.error(error);
      return { ok: false as const };
    }
    // The enquiry is stored; a failed email is logged inside and never fails the submission.
    await sendEnquiryNotification({ id, ...data, submittedAt });
    return { ok: true as const };
  });
