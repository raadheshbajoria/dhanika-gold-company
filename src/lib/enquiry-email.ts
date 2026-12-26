// Builds the "new enquiry" notification email. Pure and client-safe so it can be unit-tested.
export type EnquiryEmailInput = {
  id: string;
  name: string;
  mobile: string;
  email?: string | null;
  service: string;
  city: string;
  message: string;
  submittedAt: Date;
};

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function formatSubmittedAt(date: Date): string {
  const formatted = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(date);
  return `${formatted} IST`;
}

export function buildEnquiryEmail(input: EnquiryEmailInput): { subject: string; html: string; text: string } {
  const submitted = formatSubmittedAt(input.submittedAt);
  const email = input.email?.trim() ?? "";
  const message = input.message.trim();
  const rows: [string, string][] = [
    ["Name", input.name],
    ["Phone", `+91 ${input.mobile}`],
    ...(email ? ([["Email", email]] as [string, string][]) : []),
    ["Service", input.service],
    ["City", input.city],
    ["Submitted", submitted],
  ];

  // Strip line breaks so visitor text can never add extra email headers.
  const subject = `New enquiry: ${input.service} — ${input.name}`.replace(/[\r\n]+/g, " ");

  const text = [
    "New customer enquiry — Dhanika Gold Company",
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    "Message:",
    message || "(no message)",
    "",
    `Reference: ${input.id}`,
  ].join("\n");

  const rowHtml = rows
    .map(
      ([label, value]) => `<tr>
<td style="padding:10px 0;border-bottom:1px solid #eadfc8;font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#8a6a1f;width:120px;vertical-align:top;">${escapeHtml(label)}</td>
<td style="padding:10px 0;border-bottom:1px solid #eadfc8;font-size:16px;color:#21140e;vertical-align:top;">${escapeHtml(value)}</td>
</tr>`,
    )
    .join("");

  const html = `<!doctype html>
<html lang="en">
<body style="margin:0;padding:0;background-color:#ffffff;font-family:Arial,Helvetica,sans-serif;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#ffffff;">
<tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;border:1px solid #d6a33a;border-radius:12px;overflow:hidden;">
<tr><td style="background-color:#100b09;padding:28px 32px;border-bottom:3px solid #d6a33a;">
<div style="font-family:Georgia,'Times New Roman',serif;font-size:22px;letter-spacing:3px;color:#f5d88a;">DHANIKA GOLD COMPANY</div>
<div style="margin-top:8px;font-size:13px;letter-spacing:2px;text-transform:uppercase;color:#d6a33a;">New customer enquiry</div>
</td></tr>
<tr><td style="background-color:#fffaf0;padding:28px 32px;">
<p style="margin:0 0 18px;font-size:15px;line-height:22px;color:#21140e;">A customer has just sent an enquiry through the website.</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rowHtml}</table>
<div style="margin-top:22px;font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#8a6a1f;">Message</div>
<div style="margin-top:8px;padding:14px 16px;background-color:#ffffff;border:1px solid #eadfc8;border-radius:8px;font-size:15px;line-height:23px;color:#21140e;white-space:pre-wrap;">${
    message ? escapeHtml(message) : '<span style="color:#8a7a5a;">No message was added.</span>'
  }</div>
<table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:26px;"><tr>
<td style="background-color:#d6a33a;border-radius:6px;"><a href="tel:+91${escapeHtml(input.mobile)}" style="display:inline-block;padding:12px 22px;font-size:14px;font-weight:bold;color:#100b09;text-decoration:none;">Call customer</a></td>
<td style="width:10px;"></td>
<td style="border:1px solid #d6a33a;border-radius:6px;"><a href="https://wa.me/91${escapeHtml(input.mobile)}" style="display:inline-block;padding:11px 22px;font-size:14px;font-weight:bold;color:#8a6a1f;text-decoration:none;">WhatsApp</a></td>
</tr></table>
</td></tr>
<tr><td style="background-color:#100b09;padding:16px 32px;font-size:12px;line-height:18px;color:#c9b88f;">
This enquiry is also saved in your admin dashboard under Enquiries.<br>Reference: ${escapeHtml(input.id)}
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;

  return { subject, html, text };
}
