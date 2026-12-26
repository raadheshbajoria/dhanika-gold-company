import { cn } from "@/lib/utils";

export function LotusMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 52" className={cn("h-8 w-auto", className)} aria-hidden="true">
      <defs>
        <linearGradient id="lotus-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--champagne)" />
          <stop offset="0.5" stopColor="var(--gold)" />
          <stop offset="1" stopColor="var(--gold-deep)" />
        </linearGradient>
      </defs>
      <g fill="url(#lotus-gold)">
        <path d="M32 6c-8 12-8 26 0 36 8-10 8-24 0-36z" />
        <path d="M30 42C20 38 13 28 13 16c8 4 14 13 17 26z" />
        <path d="M34 42c10-4 17-14 17-26-8 4-14 13-17 26z" />
        <path d="M29 45C18 45 8 39 4 27c10 0 19 7 25 18z" />
        <path d="M35 45c11 0 21-6 25-18-10 0-19 7-25 18z" />
      </g>
    </svg>
  );
}

export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <LotusMark className={compact ? "h-7" : "h-9"} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-brand font-semibold tracking-[0.14em] text-gold-gradient",
            compact ? "text-lg" : "text-xl sm:text-2xl",
          )}
        >
          DHANIKA
        </span>
        <span className="mt-1 text-[0.6rem] font-medium tracking-[0.42em] text-foreground/85 sm:text-[0.65rem]">
          GOLD COMPANY
        </span>
      </span>
    </span>
  );
}
