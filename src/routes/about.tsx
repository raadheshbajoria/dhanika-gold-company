import { createFileRoute } from "@tanstack/react-router";
import { Eye, Handshake, Scale, ShieldCheck, Target, Users } from "lucide-react";

import office from "@/assets/office.jpg";
import { FounderSection } from "@/components/site/FounderSection";
import { CtaBand, PageHero, SectionHeading } from "@/components/site/Sections";
import { SiteLayout } from "@/components/site/SiteLayout";
import { canonical, seo } from "@/lib/site";

export const Route = createFileRoute("/about")({
  staticData: { sitemap: true },
  head: () => ({
    meta: seo(
      "About Dhanika Gold Company | Gold Buyers in Bengaluru",
      "Learn about Dhanika Gold Company in Bengaluru, our Founder Gyan Agarwal, and our approach to gold buying and pledged gold release assistance.",
      "/about",
    ),
    links: canonical("/about"),
  }),
  component: AboutPage,
});

const VALUES = [
  { icon: ShieldCheck, title: "Trust", text: "We aim to earn confidence through honest, straightforward dealings." },
  { icon: Scale, title: "Transparency", text: "Weight, purity and value are explained clearly before any decision." },
  { icon: Users, title: "Customer first", text: "Every customer is treated with patience, courtesy and respect." },
  { icon: Handshake, title: "Integrity", text: "We do what we say and keep the process simple and fair." },
];

function AboutPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="ABOUT US"
        title={
          <>
            A Bengaluru company devoted to <span className="text-gold-gradient italic">gold</span>
          </>
        }
        intro="Dhanika Gold Company helps customers sell their gold and release pledged gold with clarity and care."
      />

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-2 lg:px-8">
        <div>
          <SectionHeading eyebrow="WHO WE ARE" title="Our company" align="left" />
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
            <p>
              Dhanika Gold Company is a gold services company based in Bengaluru, India. We work with customers who
              want to sell their gold or release gold that is pledged with a bank or financier.
            </p>
            <p>
              Gold often carries family history as well as financial value. Our role is to help you understand what
              your gold is worth and guide you through a clear, respectful process.
            </p>
            <p>
              Established in 2026, Dhanika Gold Company serves customers across Bengaluru with a focus on clear
              communication, honest assessment, and a straightforward experience at every step.
            </p>
          </div>
        </div>
        <img
          src={office}
          alt="Consultation room with a walnut desk and warm lighting"
          width={1472}
          height={1104}
          className="aspect-4/3 w-full rounded-3xl border border-gold/30 object-cover"
        />
      </section>

      <section className="border-y border-border bg-surface">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 py-20 sm:px-6 sm:py-24 md:grid-cols-2 lg:px-8">
          {[
            {
              icon: Target,
              title: "Our Mission",
              text: "To help every customer unlock the true value of their gold through a clear, guided and respectful process.",
            },
            {
              icon: Eye,
              title: "Our Vision",
              text: "To be a name Bengaluru families trust whenever they think of their gold.",
            },
          ].map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-3xl border border-gold/40 bg-surface-gradient p-8 sm:p-10">
              <Icon className="size-9 text-gold" />
              <h2 className="mt-5 text-4xl font-semibold">{title}</h2>
              <p className="mt-3 text-lg leading-relaxed text-foreground/85">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <FounderSection />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <SectionHeading eyebrow="OUR VALUES" title="What guides us" />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-2xl border border-border p-7 text-center">
              <span className="mx-auto inline-flex size-14 items-center justify-center rounded-full border border-gold/50 text-gold">
                <Icon className="size-6" />
              </span>
              <h3 className="mt-5 text-2xl font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <CtaBand />
    </SiteLayout>
  );
}
