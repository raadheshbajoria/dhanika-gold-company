import { useMutation } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Clock, Mail, MapPin, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";

import { PageHero } from "@/components/site/Sections";
import { SiteLayout } from "@/components/site/SiteLayout";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { enquirySchema } from "@/lib/enquiry-schema";
import { submitEnquiry } from "@/lib/public-data.functions";
import { canonical, PHONE_DISPLAY, PHONE_TEL, SERVICE_OPTIONS, SITE_CITY, WHATSAPP_URL, seo } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  staticData: { sitemap: true },
  head: () => ({
    meta: seo(
      "Contact Gold Buyers in Bengaluru | Dhanika Gold Company",
      "Contact Dhanika Gold Company in Bengaluru by phone, WhatsApp or enquiry form for gold buying and pledged gold release assistance.",
      "/contact",
    ),
    links: canonical("/contact"),
  }),
  component: ContactPage,
});

type Fields = "name" | "mobile" | "service" | "city" | "message";
const EMPTY: Record<Fields, string> = { name: "", mobile: "", service: "", city: "Bengaluru", message: "" };

function ContactPage() {
  const submit = useServerFn(submitEnquiry);
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<Fields, string>>>({});
  const [formError, setFormError] = useState("");
  const [sent, setSent] = useState(false);

  const mutation = useMutation({
    mutationFn: submit,
    onSuccess: (result) => {
      if (result.ok) {
        setSent(true);
        setForm(EMPTY);
      } else {
        setFormError("We could not send your enquiry. Please try again, or call or WhatsApp us.");
      }
    },
    onError: () => setFormError("We could not send your enquiry. Please try again, or call or WhatsApp us."),
  });

  const set = (key: Fields) => (value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => {
      const { [key]: _removed, ...rest } = e;
      return rest;
    });
  };

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    setFormError("");
    const parsed = enquirySchema.safeParse(form);
    if (!parsed.success) {
      const next: Partial<Record<Fields, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as Fields | undefined;
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    mutation.mutate({ data: form });
  }

  const err = (key: Fields) =>
    errors[key] ? (
      <p id={`${key}-error`} className="mt-1.5 text-sm text-destructive">
        {errors[key]}
      </p>
    ) : null;

  return (
    <SiteLayout>
      <PageHero
        eyebrow="CONTACT US"
        title={
          <>
            Let's talk about <span className="text-gold-gradient italic">your gold</span>
          </>
        }
        intro="Send us your enquiry, or reach us directly by phone or WhatsApp."
      />
      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.3fr_1fr]">
        <div className="rounded-3xl border border-border bg-surface-gradient p-6 sm:p-9">
          {sent ? (
            <div role="status" className="flex flex-col items-center py-10 text-center">
              <CheckCircle2 className="size-14 text-gold" />
              <h2 className="mt-5 text-4xl font-semibold">Thank you — enquiry received</h2>
              <p className="mt-3 max-w-md text-muted-foreground">
                Your details have been sent to the Dhanika Gold Company team.
              </p>
              <Button variant="goldOutline" className="mt-7" onClick={() => setSent(false)}>
                Send another enquiry
              </Button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
              <h2 className="text-3xl font-semibold sm:col-span-2">Customer enquiry</h2>
              <div>
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  autoComplete="name"
                  maxLength={100}
                  value={form.name}
                  onChange={(e) => set("name")(e.target.value)}
                  aria-invalid={!!errors.name}
                  className="mt-2 h-11"
                />
                {err("name")}
              </div>
              <div>
                <Label htmlFor="mobile">Mobile number</Label>
                <Input
                  id="mobile"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  maxLength={16}
                  placeholder="10-digit mobile number"
                  value={form.mobile}
                  onChange={(e) => set("mobile")(e.target.value)}
                  aria-invalid={!!errors.mobile}
                  className="mt-2 h-11"
                />
                {err("mobile")}
              </div>
              <div>
                <Label htmlFor="service">Service required</Label>
                <Select value={form.service} onValueChange={set("service")}>
                  <SelectTrigger id="service" aria-invalid={!!errors.service} className="mt-2 h-11 w-full">
                    <SelectValue placeholder="Choose a service" />
                  </SelectTrigger>
                  <SelectContent>
                    {SERVICE_OPTIONS.map((s) => (
                      <SelectItem key={s} value={s}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {err("service")}
              </div>
              <div>
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  autoComplete="address-level2"
                  maxLength={80}
                  value={form.city}
                  onChange={(e) => set("city")(e.target.value)}
                  aria-invalid={!!errors.city}
                  className="mt-2 h-11"
                />
                {err("city")}
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  rows={5}
                  maxLength={1000}
                  placeholder="Tell us briefly about your requirement (optional)"
                  value={form.message}
                  onChange={(e) => set("message")(e.target.value)}
                  aria-invalid={!!errors.message}
                  className="mt-2"
                />
                {err("message")}
              </div>
              {formError ? (
                <p role="alert" className="text-sm text-destructive sm:col-span-2">
                  {formError}
                </p>
              ) : null}
              <div className="sm:col-span-2">
                <Button type="submit" variant="gold" size="xl" disabled={mutation.isPending} className="w-full sm:w-auto">
                  {mutation.isPending ? "Sending…" : "Send Enquiry"}
                </Button>
              </div>
            </form>
          )}
        </div>

        <aside className="flex flex-col gap-5">
          <div className="rounded-3xl border border-gold/50 bg-surface p-6 sm:p-8">
            <h2 className="text-3xl font-semibold">Reach us directly</h2>
            <ul className="mt-6 space-y-5 text-sm">
              <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                <Phone className="mt-0.5 size-5 text-gold" />
                <div>
                  <p className="text-muted-foreground">Phone</p>
                  <a href={`tel:${PHONE_TEL}`} className="text-lg text-champagne hover:underline">
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </li>
              <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                <Mail className="mt-0.5 size-5 text-gold" />
                <div className="min-w-0">
                  <p className="text-muted-foreground">Email</p>
                  <a
                    href="mailto:dhanikagoldcompany@gmail.com"
                    className="break-all text-lg text-champagne hover:underline"
                  >
                    dhanikagoldcompany@gmail.com
                  </a>
                </div>
              </li>
              <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                <Clock className="mt-0.5 size-5 text-gold" />
                <div>
                  <p className="text-muted-foreground">Working hours</p>
                  <p className="text-lg text-foreground">Every day, 9:00 AM – 10:00 PM</p>
                </div>
              </li>
              <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                <MapPin className="mt-0.5 size-5 text-gold" />
                <div>
                  <p className="text-muted-foreground">Location</p>
                  <p className="text-lg text-foreground">{SITE_CITY}, India</p>
                  <Link to="/office" className="text-champagne underline-offset-4 hover:underline">
                    Visit our office
                  </Link>
                </div>
              </li>
            </ul>
            <Button asChild variant="gold" size="xl" className="mt-8 w-full">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="size-5" /> Chat on WhatsApp
              </a>
            </Button>
          </div>
        </aside>
      </section>
    </SiteLayout>
  );
}
