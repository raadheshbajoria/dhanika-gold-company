import founderPhoto from "@/assets/founder-gyan-agarwal.jpg";

import { Eyebrow } from "./Sections";

// Founder details as supplied by the owner.
export function FounderSection() {
  return (
    <section className="border-y border-border bg-surface">
      <div className="mx-auto grid max-w-5xl items-center gap-10 px-4 py-20 sm:px-6 sm:py-24 md:grid-cols-[auto_minmax(0,1fr)] md:gap-14 lg:px-8">
        <figure className="mx-auto w-full max-w-72 overflow-hidden rounded-3xl border border-gold/50 shadow-gold">
          <img
            src={founderPhoto}
            alt="Gyan Agarwal, Founder of Dhanika Gold Company"
            loading="lazy"
            width={288}
            height={288}
            className="aspect-square w-full object-cover"
          />
          <figcaption className="bg-gold-gradient px-4 py-4 text-center text-primary-foreground">
            <span className="block font-display text-2xl leading-tight font-semibold">Gyan Agarwal</span>
            <span className="block text-sm font-medium tracking-wide">Founder, Dhanika Gold Company</span>
          </figcaption>
        </figure>
        <div className="text-center md:text-left">
          <Eyebrow>MEET OUR FOUNDER</Eyebrow>
          <h2 className="mt-4 text-4xl leading-tight font-semibold text-balance sm:text-5xl">
            Gyan <span className="text-gold-gradient italic">Agarwal</span>
          </h2>
          <p className="mt-3 text-lg text-champagne">Founder, Dhanika Gold Company · Bangalore</p>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            Gyan Agarwal is the Founder of Dhanika Gold Company and a Chartered Accountant. He brings his professional
            financial background to the company's approach to transparency, responsible business practices, and
            customer service.
          </p>
        </div>
      </div>
    </section>
  );
}
