import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";

import hero from "@/assets/hero.jpg";
import office from "@/assets/office.jpg";
import valuation from "@/assets/valuation.jpg";
import { ContactButtons, CtaBand, PageHero, Placeholder } from "@/components/site/Sections";
import { SiteLayout } from "@/components/site/SiteLayout";
import { SERVICES } from "@/lib/services-content";
import { canonical, seo } from "@/lib/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/services")({
  staticData: { sitemap: true },
  head: () => ({
    meta: seo(
      "Gold Buyers in Bengaluru | Gold Buying Services — Dhanika",
      "Explore gold buying services in Bengaluru, including transparent valuation and pledged gold release assistance at Dhanika Gold Company.",
      "/services",
    ),
    links: canonical("/services"),
  }),
  component: ServicesPage,
});

const IMAGES = [
  { src: valuation, alt: "Gold necklace being weighed on a precision scale" },
  { src: hero, alt: "Gold jewellery, coins and bars on dark marble" },
  { src: office, alt: "Consultation room with a walnut desk" },
];

function ServicesPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="OUR SERVICES"
        title={
          <>
            Gold buying services in <span className="text-gold-gradient italic">Bengaluru</span>
          </>
        }
        intro="From buying your gold to pledged gold release assistance and valuation, we explain each step before you decide."
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
        {SERVICES.map((service, i) => {
          const image = IMAGES[i];
          return (
            <section
              key={service.id}
              id={service.id}
              className="grid scroll-mt-28 items-center gap-10 border-b border-border py-14 last:border-b-0 lg:grid-cols-2 lg:gap-16"
            >
              {image ? (
                <img
                  src={image.src}
                  alt={image.alt}
                  loading={i === 0 ? "eager" : "lazy"}
                  width={1472}
                  height={1104}
                  className={cn(
                    "aspect-4/3 w-full rounded-3xl border border-gold/30 object-cover",
                    i % 2 === 1 && "lg:order-2",
                  )}
                />
              ) : null}
              <div>
                <span className="font-display text-6xl leading-none font-semibold text-gold-gradient">0{i + 1}</span>
                <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">{service.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-foreground/85">{service.summary}</p>
                <ul className="mt-6 space-y-3">
                  {service.details.map((d) => (
                    <li key={d} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-muted-foreground">
                      <Check className="mt-1 size-4 text-gold" /> {d}
                    </li>
                  ))}
                </ul>
                {service.placeholder ? (
                  <p className="mt-6">
                    <Placeholder>{service.placeholder}</Placeholder>
                  </p>
                ) : null}
                <ContactButtons className="mt-8" />
              </div>
            </section>
          );
        })}
      </div>
      <CtaBand />
    </SiteLayout>
  );
}
