import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Clock, MapPin, Navigation, Phone } from "lucide-react";

import { CtaBand, PageHero } from "@/components/site/Sections";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { canonical, seo } from "@/lib/site";
import { siteDataQuery } from "@/lib/site-data";

export const Route = createFileRoute("/office")({
  staticData: { sitemap: true },
  head: () => ({
    meta: seo(
      "Gold Buyers in Koramangala | Our Office — Dhanika Gold Company",
      "Visit Dhanika Gold Company in Koramangala, Bengaluru for gold buying and pledged gold release assistance. Find our office address, phone number, opening hours and directions.",
      "/office",
    ),
    links: canonical("/office"),
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(siteDataQuery),
  component: OfficePage,
});

function OfficePage() {
  const { data } = useSuspenseQuery(siteDataQuery);
  const office = data.office;

  return (
    <SiteLayout>
      <PageHero
        eyebrow="OUR OFFICE"
        title={
          <>
            Gold buyers in <span className="text-gold-gradient italic">Koramangala</span>
          </>
        }
        intro="Visit Dhanika Gold Company for gold buying and pledged gold release assistance. Our office address, phone number, opening hours and directions are listed below."
      />
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
        {office ? (
          <article data-testid="office-card" className="rounded-3xl border border-gold/50 bg-surface-gradient p-7 sm:p-10">
            <p className="font-brand text-xs tracking-[0.25em] text-gold">OUR OFFICE</p>
            <h2 className="mt-3 text-4xl font-semibold">{office.name}</h2>
            <dl className="mt-7 space-y-5 text-base leading-relaxed">
              <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                <MapPin className="mt-1 size-5 text-gold" />
                <div>
                  <dt className="text-sm text-muted-foreground">Address</dt>
                  <dd className="text-foreground">{office.address || "Address to be added"}</dd>
                </div>
              </div>
              <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                <Phone className="mt-1 size-5 text-gold" />
                <div>
                  <dt className="text-sm text-muted-foreground">Phone</dt>
                  <dd>
                    {office.phone ? (
                      <a href={`tel:${office.phone.replace(/\s/g, "")}`} className="text-champagne hover:underline">
                        {office.phone}
                      </a>
                    ) : (
                      "Contact number to be added"
                    )}
                  </dd>
                </div>
              </div>
              <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                <Clock className="mt-1 size-5 text-gold" />
                <div>
                  <dt className="text-sm text-muted-foreground">Opening hours</dt>
                  <dd className="whitespace-pre-line text-foreground">{office.opening_hours || "Opening hours to be added"}</dd>
                </div>
              </div>
            </dl>
            <div className="mt-8">
              {office.maps_url ? (
                <Button asChild variant="gold" size="xl" className="w-full sm:w-auto">
                  <a href={office.maps_url} target="_blank" rel="noopener noreferrer">
                    <Navigation /> Get directions on Google Maps
                  </a>
                </Button>
              ) : (
                <Button variant="goldOutline" size="xl" className="w-full sm:w-auto" disabled>
                  <Navigation /> Map link to be added
                </Button>
              )}
            </div>
          </article>
        ) : (
          <p className="text-center text-muted-foreground">Our office details will be listed here soon.</p>
        )}
      </section>
      <CtaBand />
    </SiteLayout>
  );
}
