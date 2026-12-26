# Roadmap
All tasks from the first brief are built.

Completed verification:
- All 14 tests and the TypeScript check passed.
- All seven public pages have distinct descriptions, production-domain canonicals and og:url; homepage social image loads locally and matches twitter:image.
- Sitemap and robots.txt verified; public telephone and WhatsApp links use +91 94801 13902 with no old placeholder number.
- Native Google OAuth request verified by browser interception; signed-out admin redirect, reset-password screen, contact validation and mobile navigation checked without writes.
- Live retry on 26 Dec 2026: public data and auth settings requests still fail DNS resolution; actual Google navigation fails with ERR_NAME_NOT_RESOLVED. Signed-out admin redirect passes. A clearly labelled test enquiry returns the failure message without a false success; storage and authenticated admin access remain unverified.

Waiting on the owner:
- Restore connectivity to the configured user-managed Supabase project: the owner confirmed its URL is unchanged, but DNS lookup still failed on the live retry on 26 Dec 2026. Live public reads, office-record phone verification, real Google/email sign-in, admin access/logout and persisted enquiry submission cannot be checked until it is reachable. Do not switch back to Cloud or change records to work around this.
- Confirm the existing office address, opening hours and map link (Admin → Office Details); the official phone is already supplied.
- Today's gold rate (set in Admin → Gold rate)
- Founder biography / message for the founder section
- Company history, working hours, email
- Sign in once as raadheshbajoria@gmail.com to check the dashboard after connectivity returns.
- Enquiry emails to dhanikagoldcompany@gmail.com are refused by Resend (403) until a sender domain is verified there and FROM in enquiry-notification.server.ts uses it; today only raadheshbajoria@gmail.com can receive them
