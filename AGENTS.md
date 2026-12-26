<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules (Dhanika Gold Company)
- Public pages wrap content in `SiteLayout` (src/components/site); admin and auth pages do not. Why: header, footer and WhatsApp button are public-only.
- Contact details live only in `src/lib/site.ts`. Why: one place to change the phone / WhatsApp number.
- Public reads (gold rate, office) and enquiry inserts go through server functions in `src/lib/public-data.functions.ts` using the publishable-key client. Why: SSR-safe and RLS-enforced.
- Admin screens (`src/routes/_authenticated/admin.tsx`) read and write with the browser client; access is enforced by RLS via `has_role(..., 'admin')`. Why: the route gate only protects the UI.
- Admin role is granted by a trigger to confirmed accounts whose email is in `public.admin_emails`; add admins by inserting there. Why: no roles in client-editable data.
- Authentication and public server data use the user-managed Supabase connection in `src/lib/backend-config.ts`, with browser sessions in `backend-client.ts` and bearer attachment in `backend-auth-attacher.ts`; Google returns to `/auth`. Keep Cloud-generated clients and environment values untouched. Why: both active clients must use the owner's project without disconnecting Cloud or mixing sessions.
- Design tokens (black/brown/gold, fonts, gold gradients) live in `src/styles.css`; use `gold` / `goldOutline` button variants, not ad-hoc colors. Why: consistent brand look.
- Unconfirmed business details use the `Placeholder` component, never invented content. Why: owner requirement.
- The calculator's service fee rate lives in `src/lib/gold.ts` (`SERVICE_FEE_RATE`, `applyServiceFee`). Why: one tested place for the fee rule.
- Customer reviews are the `REVIEWS` list in `src/components/site/Reviews.tsx`; an empty list shows marked placeholders. Why: no invented testimonials.
- Enquiry notifications are sent by `sendEnquiryNotification` (`src/lib/enquiry-notification.server.ts`) from `submitEnquiry` after the insert, via Resend through the connector gateway, not a Supabase Edge Function; recipient comes from the `ENQUIRY_NOTIFY_EMAIL` secret. Why: this stack does not run edge functions, and a failed email must never fail a stored enquiry.
- The company has one office: the public site reads the first active row of `public.branches` as `office` (page `/office`, `/branches` redirects), and the admin "Office Details" tab edits that one row with no add or delete. Why: one office today; the table is kept so nothing is deleted and more locations can return later.
- The sitemap is router-derived: every route declares `staticData.sitemap`, and `/sitemap.xml` includes only eligible public routes. Canonical tags and the sitemap use `SITE_URL` from `src/lib/site.ts`. Why: private routes stay excluded and the confirmed public origin has one source.
