import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Banknote, BadgeCheck, Calculator, Gem, HandCoins, Landmark, Scale, Unlock } from "lucide-react";

import bangles from "@/assets/bangles.jpg";
import socialShare from "@/assets/dhanika-gold-social.jpg";
import hero from "@/assets/hero.jpg";
import { FounderSection } from "@/components/site/FounderSection";
import { Reviews } from "@/components/site/Reviews";
import { ContactButtons, CtaBand, Eyebrow, SectionHeading } from "@/components/site/Sections";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { SERVICES } from "@/lib/services-content";
import { canonical, seo, SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: seo(
      "Gold Buyers in Bengaluru | Sell Gold in Bangalore — Dhanika",
      "Dhanika Gold Company buys gold with transparent valuation in Bengaluru and offers pledged gold release assistance.",
      "/",
      new URL(socialShare, SITE_URL).href,
    ),
    links: canonical("/"),
  }),
  component: Index,
});

const SERVICE_ICONS = [HandCoins, Unlock, Gem] as const;

const HIGHLIGHTS = [
  { icon: Banknote, label: "Get Instant Cash" },
  { icon: Landmark, label: "Direct Bank Transfer" },
  { icon: BadgeCheck, label: "Quick Process" },
  { icon: BadgeCheck, label: "Hassle-Free Assistance" },
  { icon: BadgeCheck, label: "Fast Settlement" },
];

const WHY = [
  { title: "Clear, guided process", text: "We explain every step, from assessment to settlement, before you decide." },
  { title: "Assessment in front of you", text: "Your gold's weight and purity are checked and explained to you." },
  {
    title: "Help with pledged gold",
    text: "Financial assistance to help close your outstanding gold loan, with Dhanika receiving the pledged gold in exchange for the funds provided.",
  },
  { title: "Flexible settlement", text: "Receive your settlement as instant cash or by direct bank transfer." },
];

const STEPS = [
  { title: "Get in touch", text: "Call, WhatsApp or send an enquiry with your requirement." },
  { title: "Share your details", text: "Tell us about your gold, or the gold you have pledged." },
  { title: "Assessment", text: "Weight and purity are assessed and the value is explained to you." },
  { title: "Settlement", text: "Once you agree, settlement is made by cash or bank transfer." },
];

const FAQS = [
  {
    q: "What services does Dhanika Gold Company offer?",
    a: "We offer gold buying and assistance in releasing pledged gold, along with other gold-related services in Bengaluru.",
  },
  {
    q: "Is the gold calculator value a final price?",
    a: "No. The calculator gives an indicative estimate only. The final value depends on a physical assessment of your gold's weight and purity at our office.",
  },
  {
    q: "What documents do I need to bring?",
    a: "Your Aadhaar card (as address proof) and a photo ID are required when you sell gold.",
  },
  { q: "How is the settlement paid?", a: "Settlement is made as instant cash or by direct bank transfer." },
  { q: "Where is your office and what are the timings?", a: "Our address, opening hours and directions are on the Our Office page." },
];

function Index() {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <img
          src={hero}
          alt="Gold jewellery, coins and bars on dark marble"
          fetchPriority="high"
          width={1792}
          height={1008}
          className="absolute inset-0 -z-20 size-full object-cover object-[78%_center]"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-background via-background/90 to-background/55 md:via-background/85 md:to-background/10" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-background to-transparent" />
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
          <div className="max-w-2xl">
            <Eyebrow className="fade-up">GOLD BUYERS IN BENGALURU</Eyebrow>
            <h1 className="fade-up mt-6 text-5xl leading-[1.02] font-semibold text-balance sm:text-6xl lg:text-7xl">
              Unlock the <span className="text-gold-gradient italic">True Value</span> of Your Gold
            </h1>
            <p className="fade-up mt-6 max-w-xl text-lg leading-relaxed text-foreground/85">
              Dhanika Gold Company buys gold through a transparent valuation process, explaining weight, purity and
              value before you decide. We also assist with releasing pledged gold.
            </p>
            <ContactButtons className="fade-up mt-9" />
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="border-y border-border bg-surface">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-4 px-4 py-6 sm:px-6 md:grid-cols-5 lg:px-8">
          {HIGHLIGHTS.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2.5 text-sm font-medium tracking-wide text-champagne">
              <Icon className="size-5 shrink-0 text-gold" /> {label}
            </li>
          ))}
        </ul>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <SectionHeading
          eyebrow="OUR SERVICES"
          title="Gold buying and pledged gold services in Bengaluru"
          intro={
            <>
              Looking for gold buyers in Bangalore? If you want to sell gold in Bengaluru, understand its value or
              release pledged gold, our team can explain the available{" "}
              <Link to="/services" className="text-champagne underline-offset-4 hover:underline">
                gold services and next steps
              </Link>
              .
            </>
          }
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = SERVICE_ICONS[i] ?? Gem;
            return (
              <Link
                key={service.id}
                to="/services"
                hash={service.id}
                className="group flex flex-col rounded-2xl border border-border bg-surface-gradient p-7 transition-all hover:-translate-y-1 hover:border-gold/70 hover:shadow-gold"
              >
                <span className="inline-flex size-12 items-center justify-center rounded-full border border-gold/50 text-gold">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-6 text-2xl font-semibold">{service.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{service.summary}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-gold">
                  Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Why choose */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-2 lg:px-8">
          <div className="relative">
            <img
              src={bangles}
              alt="Gold bangles and chain on dark velvet"
              loading="lazy"
              width={1472}
              height={1104}
              className="aspect-4/3 w-full rounded-3xl border border-gold/30 object-cover"
            />
            <div className="absolute -right-3 -bottom-3 -z-0 hidden size-full rounded-3xl border border-gold/30 sm:block" />
          </div>
          <div>
            <SectionHeading eyebrow="WHY CHOOSE DHANIKA" title="A trusted hand for your gold" align="left" />
            <ul className="mt-9 space-y-6">
              {WHY.map((item) => (
                <li key={item.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                  <Scale className="mt-1 size-5 text-gold" />
                  <div>
                    <h3 className="text-2xl font-semibold">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <SectionHeading eyebrow="HOW IT WORKS" title="Four simple steps" />
        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <li key={step.title} className="relative rounded-2xl border border-border p-7">
              <span className="font-display text-6xl leading-none font-semibold text-gold-gradient">0{i + 1}</span>
              <h3 className="mt-4 text-2xl font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-2xl border border-gold/40 bg-surface-gradient p-7 sm:flex-row sm:p-9">
          <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
            <Calculator className="size-9 text-gold" />
            <div>
              <h2 className="text-2xl font-semibold">Curious what your gold may be worth?</h2>
              <p className="text-sm text-muted-foreground">
                Get an indicative estimate by purity and weight with our{" "}
                <Link to="/calculator" className="text-champagne underline-offset-4 hover:underline">
                  gold valuation calculator
                </Link>
                .
              </p>
            </div>
          </div>
          <Button asChild variant="gold" size="xl" className="shrink-0">
            <Link to="/calculator">
              Open Gold Calculator <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>

      <FounderSection />

      <Reviews />

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6 sm:py-28">
        <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
        <Accordion type="single" collapsible className="mt-12">
          {FAQS.map((faq) => (
            <AccordionItem key={faq.q} value={faq.q} className="border-border">
              <AccordionTrigger className="py-5 text-left font-display text-xl font-semibold hover:text-champagne hover:no-underline sm:text-2xl">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <CtaBand />
    </SiteLayout>
  );
}
