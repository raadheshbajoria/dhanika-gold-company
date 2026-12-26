import { Link } from "@tanstack/react-router";
import { Menu, Phone, MapPin } from "lucide-react";
import { useState, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { PHONE_DISPLAY, PHONE_TEL, SITE_CITY, SITE_NAME, WHATSAPP_URL } from "@/lib/site";

import { Logo } from "./Logo";
import { WhatsAppIcon } from "./WhatsAppIcon";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Our Services" },
  { to: "/calculator", label: "Gold Calculator" },
  { to: "/office", label: "Our Office" },
  { to: "/contact", label: "Contact" },
] as const;

function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" aria-label={`${SITE_NAME} home`} className="shrink-0">
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: true }}
              className="text-sm tracking-wide text-foreground/80 transition-colors hover:text-champagne"
              activeProps={{ className: "text-gold" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild variant="goldOutline" className="hidden sm:inline-flex">
            <a href={`tel:${PHONE_TEL}`}>
              <Phone /> {PHONE_DISPLAY}
            </a>
          </Button>
          <Button asChild variant="gold" className="hidden md:inline-flex">
            <Link to="/contact">Contact Us</Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="goldOutline" size="icon" className="lg:hidden" aria-label="Open menu">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85vw] max-w-sm border-border bg-background">
              <SheetTitle className="px-6 pt-6">
                <Logo compact />
              </SheetTitle>
              <nav aria-label="Mobile" className="mt-4 flex flex-col px-6">
                {NAV.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    activeOptions={{ exact: true }}
                    onClick={() => setOpen(false)}
                    className="border-b border-border py-4 font-display text-2xl text-foreground/90"
                    activeProps={{ className: "text-gold" }}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-6 flex flex-col gap-3 px-6">
                <Button asChild variant="gold" size="xl">
                  <a href={`tel:${PHONE_TEL}`}>
                    <Phone /> Call {PHONE_DISPLAY}
                  </a>
                </Button>
                <Button asChild variant="goldOutline" size="xl">
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon className="size-4" /> WhatsApp Us
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Gold buying and pledged gold release assistance in {SITE_CITY}.
          </p>
        </div>
        <div>
          <p className="font-brand text-sm tracking-[0.2em] text-gold">EXPLORE</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-foreground/80 transition-colors hover:text-champagne">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/privacy" className="text-foreground/80 transition-colors hover:text-champagne">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-brand text-sm tracking-[0.2em] text-gold">CONTACT</p>
          <ul className="mt-4 space-y-3 text-sm text-foreground/80">
            <li>
              <a href={`tel:${PHONE_TEL}`} className="inline-flex items-center gap-2 hover:text-champagne">
                <Phone className="size-4 text-gold" /> {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-champagne"
              >
                <WhatsAppIcon className="size-4 text-gold" /> WhatsApp
              </a>
            </li>
            <li className="inline-flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
              <span>
                {SITE_CITY}, India
                <br />
                <Link to="/office" className="text-champagne underline-offset-4 hover:underline">
                  Find our office
                </Link>
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 pb-20 text-xs text-muted-foreground sm:flex-row sm:px-6 sm:pr-28 sm:pb-5 lg:px-8 lg:pr-28">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="hover:text-champagne">
              Privacy Policy
            </Link>
            <Link to="/admin" className="hover:text-champagne">
              Staff login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function WhatsAppFab() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed right-4 bottom-4 z-50 inline-flex size-14 items-center justify-center rounded-full bg-gold-gradient text-primary-foreground shadow-gold transition-transform hover:scale-105 sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <WhatsAppFab />
    </div>
  );
}
