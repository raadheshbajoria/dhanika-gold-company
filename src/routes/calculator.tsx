import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Info } from "lucide-react";
import { useState } from "react";

import { ContactButtons, PageHero } from "@/components/site/Sections";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { applyServiceFee, estimateGoldValue, formatINR, PURITIES, SERVICE_FEE_RATE } from "@/lib/gold";
import { canonical, seo } from "@/lib/site";
import { siteDataQuery } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/calculator")({
  staticData: { sitemap: true },
  head: () => ({
    meta: seo(
      "Gold Valuation Calculator Bengaluru | Gold Rate Calculator Bangalore",
      "Estimate gold value by purity and weight with our gold rate calculator for Bangalore. The 1% service fee is shown separately; results are indicative, not final quotes.",
      "/calculator",
    ),
    links: canonical("/calculator"),
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(siteDataQuery),
  component: CalculatorPage,
});

function CalculatorPage() {
  const { data } = useSuspenseQuery(siteDataQuery);
  const publishedRate = data.goldRate;
  const [karat, setKarat] = useState<number>(22);
  const [weight, setWeight] = useState("");
  const [customRate, setCustomRate] = useState("");

  const rate = publishedRate ?? Number(customRate);
  const value = estimateGoldValue(Number(weight), karat, rate);
  const { fee, net } = applyServiceFee(value);
  const feePercent = `${SERVICE_FEE_RATE * 100}%`;

  return (
    <SiteLayout>
      <PageHero
        eyebrow="GOLD CALCULATOR"
        title={
          <>
            Gold Valuation Calculator <span className="text-gold-gradient italic">Bengaluru</span>
          </>
        }
        intro="Use this gold rate calculator for Bangalore to estimate value by purity and weight, with the 1% service fee shown separately. Results are indicative estimates, not final purchase quotes."
      />
      <section className="mx-auto grid max-w-5xl gap-6 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_1fr]">
        <div className="rounded-3xl border border-border bg-surface-gradient p-6 sm:p-9">
          <fieldset>
            <legend className="text-sm font-medium tracking-wide text-champagne">Gold purity</legend>
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {PURITIES.map((p) => (
                <button
                  key={p.karat}
                  type="button"
                  aria-pressed={karat === p.karat}
                  onClick={() => setKarat(p.karat)}
                  className={cn(
                    "rounded-xl border px-3 py-3 text-center transition-colors",
                    karat === p.karat
                      ? "border-gold bg-gold/15 text-champagne"
                      : "border-border text-foreground/80 hover:border-gold/60",
                  )}
                >
                  <span className="block font-display text-2xl font-semibold">{p.label}</span>
                  <span className="block text-xs text-muted-foreground">{p.note}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-7">
            <Label htmlFor="weight" className="text-champagne">
              Weight (grams)
            </Label>
            <Input
              id="weight"
              type="number"
              inputMode="decimal"
              min="0"
              step="0.01"
              placeholder="e.g. 10"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="mt-2 h-12 text-lg"
            />
          </div>

          <div className="mt-7">
            <Label htmlFor="rate" className="text-champagne">
              Gold rate per gram, 24K (₹)
            </Label>
            {publishedRate != null ? (
              <>
                <Input id="rate" value={formatINR(publishedRate)} readOnly className="mt-2 h-12 text-lg" />
                <p className="mt-2 text-xs text-muted-foreground">
                  Indicative rate set by Dhanika Gold Company
                  {data.rateUpdatedAt
                    ? `, updated ${new Date(data.rateUpdatedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}`
                    : ""}
                  .
                </p>
              </>
            ) : (
              <>
                <Input
                  id="rate"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  placeholder="Enter today's 24K rate per gram"
                  value={customRate}
                  onChange={(e) => setCustomRate(e.target.value)}
                  className="mt-2 h-12 text-lg"
                />
                <p className="mt-2 text-xs text-muted-foreground">
                  Our rate has not been published yet. Enter a rate to see an estimate.
                </p>
              </>
            )}
          </div>
        </div>

        <div className="flex flex-col rounded-3xl border border-gold/50 bg-surface p-6 sm:p-9">
          <p className="font-brand text-xs tracking-[0.3em] text-gold">INDICATIVE VALUE</p>
          <p
            className="mt-4 font-display text-5xl leading-none font-semibold text-gold-gradient sm:text-6xl"
            aria-live="polite"
            data-testid="estimate"
          >
            {value > 0 ? formatINR(net) : "₹ —"}
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            {value > 0
              ? `${weight} g of ${karat}K gold at ${formatINR(rate)} per gram (24K)`
              : "Enter purity, weight and rate to see an estimate."}
          </p>
          <dl className="mt-5 space-y-2 border-t border-border pt-4 text-sm">
            <div className="flex items-center justify-between gap-4">
              <dt className="text-muted-foreground">Gold value</dt>
              <dd data-testid="gold-value">{value > 0 ? formatINR(value) : "—"}</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-muted-foreground">Service fee ({feePercent})</dt>
              <dd data-testid="service-fee">{value > 0 ? `− ${formatINR(fee)}` : "—"}</dd>
            </div>
            <div className="flex items-center justify-between gap-4 font-medium text-champagne">
              <dt>Estimate after service fee</dt>
              <dd>{value > 0 ? formatINR(net) : "—"}</dd>
            </div>
          </dl>
          <div className="mt-6 grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-xl border border-gold/40 bg-gold/5 p-4 text-sm leading-relaxed text-foreground/85">
            <Info className="mt-0.5 size-4 text-gold" />
            <p>
              <strong className="text-champagne">This is an estimate, not a final purchase quote.</strong> The final
              value is decided only after a physical assessment of your gold's weight and purity at{" "}
              <Link to="/office" className="text-champagne underline-offset-4 hover:underline">
                our office in Koramangala
              </Link>
              .
            </p>
          </div>
          <ContactButtons className="mt-auto pt-8 sm:flex-col xl:flex-row" />
        </div>
      </section>
    </SiteLayout>
  );
}
