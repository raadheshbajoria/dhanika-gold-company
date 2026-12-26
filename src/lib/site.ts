// Brand and contact constants shared by every page. Change contact details here only.
export const SITE_NAME = "Dhanika Gold Company";
export const SITE_CITY = "Bengaluru";
export const SITE_URL = "https://dhanikagold.in";
export const PHONE_DISPLAY = "+91 94801 13902";
export const PHONE_TEL = "+919480113902";
const WHATSAPP_NUMBER = "919480113902";
const WHATSAPP_TEXT = "Hello Dhanika Gold Company, I would like to know more about your gold services.";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_TEXT)}`;

export const SERVICE_OPTIONS = [
  "Gold buying",
  "Pledged gold release assistance",
  "Other gold-related service",
] as const;

// Includes retired service values so historical enquiries remain visible in admin charts and filters.
export const ADMIN_SERVICE_OPTIONS = [
  "Gold buying",
  "Gold selling",
  "Pledged gold release assistance",
  "Other gold-related service",
] as const;

export function canonical(path: string) {
  return [{ rel: "canonical", href: new URL(path, SITE_URL).href }];
}

export function seo(title: string, description: string, path: string, image?: string) {
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: new URL(path, SITE_URL).href },
    ...(image
      ? [
          { property: "og:image", content: image },
          { property: "og:image:width", content: "1200" },
          { property: "og:image:height", content: "630" },
          { name: "twitter:image", content: image },
        ]
      : []),
    { name: "twitter:card", content: "summary_large_image" },
  ];
}
