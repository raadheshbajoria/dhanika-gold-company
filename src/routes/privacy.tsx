import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { PageHero } from "@/components/site/Sections";
import { SiteLayout } from "@/components/site/SiteLayout";
import { canonical, seo, SITE_NAME } from "@/lib/site";

export const Route = createFileRoute("/privacy")({
  staticData: { sitemap: true },
  head: () => ({
    meta: seo(
      "Privacy Policy | Dhanika Gold Company Bengaluru",
      "Read the Dhanika Gold Company privacy policy for enquiries, cookies and third-party services used on dhanikagold.in.",
      "/privacy",
    ),
    links: canonical("/privacy"),
  }),
  component: PrivacyPage,
});

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-border pt-8">
      <h2 className="text-3xl font-semibold text-champagne">{title}</h2>
      <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground">{children}</div>
    </section>
  );
}

const USES = [
  {
    title: "To personalize your experience",
    text: "Your information helps us to better respond to your individual needs.",
  },
  {
    title: "To improve our website",
    text: "We continually strive to improve our website offerings based on the information and feedback we receive from you.",
  },
  {
    title: "To improve customer service",
    text: "Your information helps us to respond more effectively to your service requests and support needs.",
  },
  {
    title: "To process transactions",
    text: "Your information, whether public or private, will not be sold, exchanged, transferred, or given to any other company for any reason whatsoever, without your consent, other than for the express purpose of service requested.",
  },
  { title: "To administer a contest, promotion, survey or other site features", text: "" },
];

function PrivacyPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="PRIVACY POLICY"
        title={
          <>
            Your <span className="text-gold-gradient italic">privacy</span> matters to us
          </>
        }
        intro={`How ${SITE_NAME} collects, uses and protects the information you share through this website.`}
      />
      <div className="mx-auto max-w-3xl space-y-10 px-4 py-14 sm:px-6 sm:py-20">
        <Block title="Information we collect">
          <p>
            We collect information from you when you register on our site, put in a query, respond to a survey, or fill
            out a form. When registering on our site, as appropriate, you may be asked to provide the following
            details: your name and phone number.
          </p>
          <p>
            When you voluntarily send us electronic mail, we will keep a record of this information so that we can
            respond to you. We only collect information from you when you register on our site or fill out a form.
            Also, when filling out a form on our site, you may be asked to enter your: name, e-mail address or phone
            number. You may, however, visit our site anonymously.
          </p>
        </Block>

        <Block title="How we use your information">
          <p>The information we collect from you may be used in one of the following ways:</p>
          <ul className="space-y-4">
            {USES.map((use) => (
              <li key={use.title}>
                <strong className="font-medium text-foreground">{use.title}</strong>
                {use.text ? <span className="block">{use.text}</span> : null}
              </li>
            ))}
          </ul>
          <p>
            The phone number you provide may be used to send you information, respond to inquiries, and/or other
            requests or questions.
          </p>
          <p>
            In case you have submitted your personal information and contact details, we reserve the rights to Call,
            SMS, Email or WhatsApp about our products and offers, even if your number has DND activated on it.
          </p>
        </Block>

        <Block title="How we protect your information">
          <p>
            We implement a variety of security measures to maintain the safety of your personal information when you
            enter, submit, or access your personal information.
          </p>
        </Block>

        <Block title="Cookies">
          <p>
            This website's public pages do not set advertising or analytics cookies. If you sign in as staff to the
            admin area, your authentication session is stored in your browser so you remain signed in.
          </p>
        </Block>

        <Block title="Website data and third-party services">
          <p>
            The details you enter in our enquiry form (name, mobile number, service, city and message) are stored in
            our database service (Supabase) and sent as an email notification via Resend so that our team can respond
            to you.
          </p>
          <p>
            The fonts on this website are loaded from Google Fonts, so your browser contacts Google's servers when a
            page loads. If you tap a WhatsApp button, you are taken to WhatsApp, which handles your data under its own
            privacy policy. Staff who sign in to our admin area authenticate through Supabase (using email and password
            or Google sign-in), and their sign-in session is saved in their browser.
          </p>
        </Block>

        <Block title="Sharing your information">
          <p>
            We do not sell, trade, or otherwise transfer to outside parties your personally identifiable information.
            This does not include trusted third parties who assist us in operating our website, conducting our
            business, or servicing you, so long as those parties agree to keep this information confidential. We may
            also release your information when we believe release is appropriate to comply with the law, enforce our
            site policies, or protect ours or others' rights, property, or safety. However, non-personally identifiable
            visitor information may be provided to other parties for marketing, advertising, or other uses.
          </p>
        </Block>

        <Block title="Online privacy policy only">
          <p>
            This online privacy policy applies only to information collected through our website and not to
            information collected offline.
          </p>
        </Block>

        <Block title="Your consent">
          <p>By using our site, you consent to our website's privacy policy.</p>
        </Block>

        <Block title="Contact us">
          <p>
            If there are any questions regarding this privacy policy you may{" "}
            <Link to="/contact" className="text-champagne underline underline-offset-4">
              contact us
            </Link>
            .
          </p>
        </Block>
      </div>
    </SiteLayout>
  );
}
