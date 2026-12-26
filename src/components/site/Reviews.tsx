import { ArrowLeft, ArrowRight, UserRound } from "lucide-react";
import { useState } from "react";

import { Placeholder, SectionHeading } from "./Sections";

type Review = { text: string; name: string; area: string; photo?: string };

// Real customer reviews go here. While this list is empty the slider shows marked placeholders.
const REVIEWS: Review[] = [
  {
    text: "Great place to have an authenticated process for selling gold. They gave clarity as to what you are getting and the transparency maintained is remarkable. It was an amazing experience and appreciate the support. Dhanika is the place if you want to sell Gold. Kudos to the team!",
    name: "Seema",
    area: "Bangalore",
  },
  {
    text: "Nice and pleasant experience. The staff are courteous and very helpful throughout the process of selling gold. It was one of the best services I have received recently. I must say I got a better price for my gold here compared to other gold buyers. Thanks for the excellent service!",
    name: "Mohini",
    area: "Bangalore",
  },
];
const PLACEHOLDER_SLIDES = 3;

export function Reviews() {
  const [index, setIndex] = useState(0);
  const count = REVIEWS.length || PLACEHOLDER_SLIDES;
  const review = REVIEWS[index];
  const go = (step: number) => setIndex((i) => (i + step + count) % count);

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <SectionHeading eyebrow="REVIEWS" title="Real Customers, Real Experiences" />
      <div className="relative isolate mt-14 overflow-hidden rounded-3xl border border-gold/40 bg-surface-gradient px-4 py-10 sm:px-16 sm:py-14">
        <div className="glow-gold absolute inset-0 -z-10" />
        <div className="mx-auto grid max-w-4xl grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 sm:gap-5">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous review"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-gold/60 text-gold transition-colors hover:bg-gold/15"
          >
            <ArrowLeft className="size-4" />
          </button>
          <figure
            key={index}
            aria-live="polite"
            className="fade-up grid min-h-64 items-center gap-6 rounded-2xl border border-border bg-background p-6 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-8 sm:p-9"
          >
            <div className="mx-auto inline-flex size-28 items-center justify-center overflow-hidden rounded-full border border-gold/50 bg-gold/10 text-gold sm:size-36">
              {review?.photo ? (
                <img src={review.photo} alt="" className="size-full object-cover" />
              ) : (
                <UserRound className="size-12" />
              )}
            </div>
            <div className="border-gold/70 sm:border-l-2 sm:pl-8">
              <span className="block font-display text-6xl leading-[0.6] text-gold" aria-hidden="true">
                “
              </span>
              <blockquote className="text-base leading-relaxed text-foreground/90">
                {review ? review.text : <Placeholder>Customer review {index + 1} — to be added</Placeholder>}
              </blockquote>
              <figcaption className="mt-6">
                <span className="block font-semibold text-champagne">{review ? review.name : "Customer name"}</span>
                <span className="block text-sm text-muted-foreground">{review ? review.area : "Area, Bangalore"}</span>
              </figcaption>
            </div>
          </figure>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next review"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-gold/60 text-gold transition-colors hover:bg-gold/15"
          >
            <ArrowRight className="size-4" />
          </button>
        </div>
        <div className="mt-7 flex justify-center gap-2" aria-hidden="true">
          {Array.from({ length: count }, (_, i) => (
            <span key={i} className={i === index ? "h-1.5 w-6 rounded-full bg-gold" : "size-1.5 rounded-full bg-gold/30"} />
          ))}
        </div>
      </div>
    </section>
  );
}
