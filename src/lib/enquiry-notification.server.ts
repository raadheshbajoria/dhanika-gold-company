import { buildEnquiryEmail, type EnquiryEmailInput } from "./enquiry-email";

const RESEND_EMAILS_URL = "https://api.resend.com/emails";

// Placeholder test sender from Resend: it only delivers to the Resend account owner's own address.
// Replace with an address on your verified domain in Resend (for example, after verifying dhanikagold.in)
// to deliver to other inboxes such as dhanikagoldcompany@gmail.com.
const FROM = "Dhanika Gold Company <onboarding@resend.dev>";

export type NotificationResult = { sent: true } | { sent: false; reason: string };

// Emails the administrator about one stored enquiry. Never throws: the enquiry is already saved,
// so a failed email is logged and reported to the caller, not surfaced to the customer.
export async function sendEnquiryNotification(enquiry: EnquiryEmailInput): Promise<NotificationResult> {
  const fail = (reason: string): NotificationResult => {
    console.error(`[enquiry-notification] not sent for enquiry ${enquiry.id}: ${reason}`);
    return { sent: false, reason };
  };

  const resendKey = process.env["RESEND_API_KEY"]?.trim();
  const to = process.env["ENQUIRY_NOTIFY_EMAIL"]?.trim();
  if (!resendKey) return fail("RESEND_API_KEY is not configured");
  if (!to) return fail("ENQUIRY_NOTIFY_EMAIL (administrator address) is not configured");

  const { subject, html, text } = buildEnquiryEmail(enquiry);
  try {
    const response = await fetch(RESEND_EMAILS_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${resendKey}`,
        // One email per stored enquiry, even if this request is retried.
        "Idempotency-Key": `enquiry-notification-${enquiry.id}`,
      },
      body: JSON.stringify({ from: FROM, to: [to], subject, html, text }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      return fail(`Resend request failed [${response.status}]: ${await response.text()}`);
    }
    console.log(`[enquiry-notification] sent for enquiry ${enquiry.id}`);
    return { sent: true };
  } catch (error) {
    return fail(error instanceof Error ? error.message : String(error));
  }
}
