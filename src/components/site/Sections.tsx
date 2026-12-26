import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "@/lib/site";

import { WhatsAppIcon } from "./WhatsAppIcon";

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("inline-flex items-center gap-3 font-brand text-[0.68rem] tracking-[0.2em] whitespace-nowrap text-gold sm:text-xs sm:tracking-[0.32em]", className)}>
      <span className="h-px w-5 bg-gold/70 sm:w-8" />
      {children}
      <span className="h-px w-5 bg-gold/70 sm:w-8" />
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "center" | "left";
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-4 text-4xl leading-tight font-semibold text-balance sm:text-5xl">{title}</h2>
      {intro ? <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">{intro}</p> : null}
    </div>
  );
}

export function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: ReactNode; intro: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden border-b border-border bg-surface-gradient">
      <div className="glow-gold absolute inset-0 -z-10" />
      <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 sm:py-24">
        <Eyebrow className="fade-up">{eyebrow}</Eyebrow>
        <h1 className="fade-up mt-5 text-5xl leading-[1.05] font-semibold text-balance sm:text-6xl">{title}</h1>
        <p className="fade-up mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {intro}
        </p>
      </div>
    </section>
  );
}

/** Clearly marked placeholder for details the business has not supplied yet. */
export function Placeholder({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-block rounded-md border border-dashed border-gold/50 bg-gold/5 px-2.5 py-1 text-sm text-champagne/90 italic",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function ContactButtons({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col gap-3 sm:flex-row", className)}>
      <Button asChild variant="gold" size="xl">
        <Link to="/contact">
          <Phone /> Contact Us
        </Link>
      </Button>
      <Button asChild variant="goldOutline" size="xl">
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon className="size-4" /> WhatsApp Us
        </a>
      </Button>
    </div>
  );
}

export function CtaBand() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="relative isolate mx-auto max-w-5xl overflow-hidden rounded-3xl border border-gold/40 bg-surface-gradient px-6 py-12 text-center sm:px-12 sm:py-16">
        <div className="glow-gold absolute inset-0 -z-10" />
        <h2 className="text-4xl font-semibold text-balance sm:text-5xl">
          Speak to <span className="text-gold-gradient">Dhanika</span> today
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Tell us what you need and our team will guide you through the next step.
        </p>
        <ContactButtons className="mt-8 justify-center" />
        <p className="mt-6 text-sm text-muted-foreground">
          Or call{" "}
          <a href={`tel:${PHONE_TEL}`} className="text-champagne underline-offset-4 hover:underline">
            {PHONE_DISPLAY}
          </a>
        </p>
      </div>
    </section>
  );
}
