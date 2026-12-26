import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { LogOut, Search } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Logo } from "@/components/site/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/lib/backend-client";
import type { Tables } from "@/integrations/supabase/types";
import { formatINR } from "@/lib/gold";
import { ADMIN_SERVICE_OPTIONS } from "@/lib/site";

export const Route = createFileRoute("/_authenticated/admin")({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { title: "Admin Dashboard — Dhanika Gold Company" },
      { name: "description", content: "Dhanika Gold Company admin dashboard." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminPage,
});

type Enquiry = Tables<"enquiries">;
type Office = Tables<"branches">;

const STATUSES = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "in_progress", label: "In progress" },
  { value: "closed", label: "Closed" },
] as const;
const statusLabel = (value: string) => STATUSES.find((s) => s.value === value)?.label ?? value;

const enquiriesKey = ["admin", "enquiries"] as const;
const officeKey = ["admin", "office"] as const;
const rateKey = ["admin", "rate"] as const;

function AdminPage() {
  const { user } = Route.useRouteContext();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const admin = useQuery({
    queryKey: ["is-admin", user.id],
    queryFn: async () => {
      const { data, error } = await supabase.rpc("has_role", { _user_id: user.id, _role: "admin" });
      if (error) throw error;
      return data === true;
    },
  });

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    await navigate({ to: "/auth", replace: true });
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-surface">
        <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 sm:px-6">
          <Link to="/" className="min-w-0">
            <Logo compact />
          </Link>
          <div className="flex items-center gap-3">
            <span className="hidden max-w-56 truncate text-sm text-muted-foreground sm:block">{user.email}</span>
            <Button variant="goldOutline" size="sm" onClick={() => void signOut()}>
              <LogOut /> Sign out
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {admin.isPending ? (
          <p className="py-20 text-center text-muted-foreground">Loading…</p>
        ) : admin.data !== true ? (
          <div className="mx-auto max-w-md py-20 text-center">
            <h1 className="text-4xl font-semibold">No admin access</h1>
            <p className="mt-3 text-muted-foreground">
              {user.email} is not approved for the admin dashboard. Sign in with an approved staff account.
            </p>
          </div>
        ) : (
          <>
            <h1 className="text-4xl font-semibold">Admin dashboard</h1>
            <Tabs defaultValue="overview" className="mt-6">
              <TabsList className="h-auto flex-wrap justify-start">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="enquiries">Enquiries</TabsTrigger>
                <TabsTrigger value="office">Office Details</TabsTrigger>
                <TabsTrigger value="rate">Gold rate</TabsTrigger>
              </TabsList>
              <TabsContent value="overview" className="mt-6">
                <Overview />
              </TabsContent>
              <TabsContent value="enquiries" className="mt-6">
                <EnquiriesTab />
              </TabsContent>
              <TabsContent value="office" className="mt-6">
                <OfficeTab />
              </TabsContent>
              <TabsContent value="rate" className="mt-6">
                <RateTab />
              </TabsContent>
            </Tabs>
          </>
        )}
      </main>
    </div>
  );
}

function useEnquiries() {
  return useQuery({
    queryKey: enquiriesKey,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("enquiries")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(1000);
      if (error) throw error;
      return data;
    },
  });
}

function Bars({ title, rows, total }: { title: string; rows: { label: string; count: number }[]; total: number }) {
  return (
    <section className="rounded-2xl border border-border bg-surface-gradient p-6">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <ul className="mt-4 space-y-3">
        {rows.map((row) => (
          <li key={row.label}>
            <div className="flex justify-between gap-3 text-sm">
              <span className="min-w-0 truncate">{row.label}</span>
              <span className="text-champagne">{row.count}</span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
              <div className="h-full bg-gold-gradient" style={{ width: `${total ? (row.count / total) * 100 : 0}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Overview() {
  const { data = [], isPending, isError } = useEnquiries();
  if (isPending) return <p className="text-muted-foreground">Loading…</p>;
  if (isError) return <p className="text-destructive">Could not load enquiries.</p>;
  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const stats = [
    { label: "Total enquiries", value: data.length },
    { label: "New", value: data.filter((e) => e.status === "new").length },
    { label: "Last 7 days", value: data.filter((e) => new Date(e.created_at).getTime() >= weekAgo).length },
    { label: "Closed", value: data.filter((e) => e.status === "closed").length },
  ];
  return (
    <div className="space-y-5">
      <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-border bg-surface-gradient p-6">
            <dt className="text-sm text-muted-foreground">{s.label}</dt>
            <dd className="mt-2 font-display text-5xl font-semibold text-gold-gradient">{s.value}</dd>
          </div>
        ))}
      </dl>
      <div className="grid gap-5 lg:grid-cols-2">
        <Bars
          title="By status"
          total={data.length}
          rows={STATUSES.map((s) => ({ label: s.label, count: data.filter((e) => e.status === s.value).length }))}
        />
        <Bars
          title="By service"
          total={data.length}
          rows={ADMIN_SERVICE_OPTIONS.map((s) => ({ label: s, count: data.filter((e) => e.service === s).length }))}
        />
      </div>
    </div>
  );
}

function EnquiryCard({ enquiry }: { enquiry: Enquiry }) {
  const queryClient = useQueryClient();
  const [status, setStatus] = useState(enquiry.status);
  const [notes, setNotes] = useState(enquiry.notes);
  const dirty = status !== enquiry.status || notes !== enquiry.notes;

  const save = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("enquiries").update({ status, notes: notes.trim() }).eq("id", enquiry.id);
      if (error) throw error;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: enquiriesKey });
      toast.success("Enquiry updated");
    },
    onError: () => toast.error("Could not update the enquiry"),
  });

  return (
    <li className="rounded-2xl border border-border bg-surface-gradient p-5 sm:p-6">
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h3 className="text-2xl font-semibold">{enquiry.name}</h3>
            <span className="rounded-full border border-gold/50 px-2.5 py-0.5 text-xs text-champagne">
              {statusLabel(enquiry.status)}
            </span>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            {new Date(enquiry.created_at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}
          </p>
          <dl className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1.5 text-sm">
            <dt className="text-muted-foreground">Mobile</dt>
            <dd>
              <a href={`tel:+91${enquiry.mobile}`} className="text-champagne hover:underline">
                {enquiry.mobile}
              </a>
            </dd>
            <dt className="text-muted-foreground">Service</dt>
            <dd>{enquiry.service}</dd>
            <dt className="text-muted-foreground">City</dt>
            <dd>{enquiry.city}</dd>
            <dt className="text-muted-foreground">Message</dt>
            <dd className="break-words whitespace-pre-wrap">{enquiry.message || "—"}</dd>
          </dl>
        </div>
        <div className="space-y-3">
          <div>
            <Label htmlFor={`status-${enquiry.id}`}>Status</Label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger id={`status-${enquiry.id}`} className="mt-1.5 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {STATUSES.map((s) => (
                  <SelectItem key={s.value} value={s.value}>
                    {s.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor={`notes-${enquiry.id}`}>Internal notes</Label>
            <Textarea
              id={`notes-${enquiry.id}`}
              rows={3}
              maxLength={4000}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="mt-1.5"
            />
          </div>
          <Button variant="gold" size="sm" disabled={!dirty || save.isPending} onClick={() => save.mutate()}>
            {save.isPending ? "Saving…" : "Save changes"}
          </Button>
        </div>
      </div>
    </li>
  );
}

function EnquiriesTab() {
  const { data = [], isPending, isError } = useEnquiries();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [service, setService] = useState("all");
  const q = search.trim().toLowerCase();
  const rows = data.filter(
    (e) =>
      (status === "all" || e.status === status) &&
      (service === "all" || e.service === service) &&
      (!q || `${e.name} ${e.mobile} ${e.city} ${e.message} ${e.notes}`.toLowerCase().includes(q)),
  );

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto_auto]">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-gold" />
          <Input
            type="search"
            aria-label="Search enquiries"
            placeholder="Search name, mobile, city or message"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger aria-label="Filter by status" className="sm:w-44">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            {STATUSES.map((s) => (
              <SelectItem key={s.value} value={s.value}>
                {s.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={service} onValueChange={setService}>
          <SelectTrigger aria-label="Filter by service" className="sm:w-64">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All services</SelectItem>
            {ADMIN_SERVICE_OPTIONS.map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      {isPending ? (
        <p className="mt-8 text-muted-foreground">Loading…</p>
      ) : isError ? (
        <p className="mt-8 text-destructive">Could not load enquiries.</p>
      ) : rows.length === 0 ? (
        <p className="mt-10 text-center text-muted-foreground">
          {data.length === 0 ? "No enquiries yet." : "No enquiries match these filters."}
        </p>
      ) : (
        <ul className="mt-6 space-y-4">
          {rows.map((e) => (
            <EnquiryCard key={`${e.id}-${e.updated_at}`} enquiry={e} />
          ))}
        </ul>
      )}
    </div>
  );
}

type OfficeForm = { name: string; address: string; phone: string; opening_hours: string; maps_url: string };

function OfficeTab() {
  const queryClient = useQueryClient();
  const [draft, setDraft] = useState<OfficeForm | null>(null);
  const [formError, setFormError] = useState("");

  const offices = useQuery({
    queryKey: officeKey,
    queryFn: async () => {
      const { data, error } = await supabase.from("branches").select("*").order("sort_order").order("name");
      if (error) throw error;
      return data;
    },
  });
  // The website shows the first visible row, so that is the one edited here.
  const office: Office | undefined = offices.data?.find((o) => o.is_active) ?? offices.data?.[0];
  const form: OfficeForm = draft ?? {
    name: office?.name ?? "",
    address: office?.address ?? "",
    phone: office?.phone ?? "",
    opening_hours: office?.opening_hours ?? "",
    maps_url: office?.maps_url ?? "",
  };
  const setField = (key: keyof OfficeForm, value: string) => setDraft({ ...form, [key]: value });

  const save = useMutation({
    mutationFn: async (values: OfficeForm) => {
      const row = {
        name: values.name.trim(),
        address: values.address.trim(),
        phone: values.phone.trim(),
        opening_hours: values.opening_hours.trim(),
        maps_url: values.maps_url.trim(),
      };
      const { error } = office
        ? await supabase.from("branches").update(row).eq("id", office.id)
        : await supabase.from("branches").insert({ ...row, area: "", is_active: true, sort_order: 0 });
      if (error) throw error;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: officeKey });
      await queryClient.invalidateQueries({ queryKey: ["site-data"] });
      setDraft(null);
      toast.success("Office details saved");
    },
    onError: () => toast.error("Could not save the office details"),
  });

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!form.name.trim()) return setFormError("Office name is required.");
    if (form.maps_url.trim() && !/^https:\/\//i.test(form.maps_url.trim()))
      return setFormError("The Google Maps link must start with https://");
    setFormError("");
    save.mutate(form);
  }

  if (offices.isPending) return <p className="text-muted-foreground">Loading…</p>;
  if (offices.isError) return <p className="text-destructive">Could not load the office details.</p>;

  return (
    <form onSubmit={onSubmit} className="max-w-2xl space-y-4 rounded-2xl border border-border bg-surface-gradient p-6 sm:p-8">
      <div>
        <h2 className="text-3xl font-semibold">Office details</h2>
        <p className="mt-1 text-sm text-muted-foreground">Shown on the Our Office page of the website.</p>
      </div>
      <div>
        <Label htmlFor="o-name">Office name</Label>
        <Input id="o-name" maxLength={120} value={form.name} onChange={(e) => setField("name", e.target.value)} className="mt-1.5" />
      </div>
      <div>
        <Label htmlFor="o-address">Address</Label>
        <Textarea id="o-address" rows={3} maxLength={500} value={form.address} onChange={(e) => setField("address", e.target.value)} className="mt-1.5" />
      </div>
      <div>
        <Label htmlFor="o-phone">Phone number</Label>
        <Input id="o-phone" type="tel" maxLength={30} value={form.phone} onChange={(e) => setField("phone", e.target.value)} className="mt-1.5" />
      </div>
      <div>
        <Label htmlFor="o-hours">Opening hours</Label>
        <Textarea id="o-hours" rows={2} maxLength={300} placeholder="e.g. Monday to Saturday, 10 am – 7 pm" value={form.opening_hours} onChange={(e) => setField("opening_hours", e.target.value)} className="mt-1.5" />
      </div>
      <div>
        <Label htmlFor="o-maps">Google Maps link</Label>
        <Input id="o-maps" type="url" maxLength={500} placeholder="https://maps.google.com/…" value={form.maps_url} onChange={(e) => setField("maps_url", e.target.value)} className="mt-1.5" />
      </div>
      {formError ? (
        <p role="alert" className="text-sm text-destructive">
          {formError}
        </p>
      ) : null}
      <Button type="submit" variant="gold" disabled={save.isPending || draft === null}>
        {save.isPending ? "Saving…" : "Save office details"}
      </Button>
    </form>
  );
}

function RateTab() {
  const queryClient = useQueryClient();
  const [value, setValue] = useState<string | null>(null);
  const [error, setError] = useState("");

  const rate = useQuery({
    queryKey: rateKey,
    queryFn: async () => {
      const { data, error } = await supabase.from("site_settings").select("gold_rate_24k, updated_at").maybeSingle();
      if (error) throw error;
      return data;
    },
  });
  const current = rate.data?.gold_rate_24k == null ? null : Number(rate.data.gold_rate_24k);
  const input = value ?? (current == null ? "" : String(current));

  const save = useMutation({
    mutationFn: async (next: number | null) => {
      const { error } = await supabase.from("site_settings").update({ gold_rate_24k: next }).eq("id", true);
      if (error) throw error;
    },
    onSuccess: async () => {
      setValue(null);
      await queryClient.invalidateQueries({ queryKey: rateKey });
      await queryClient.invalidateQueries({ queryKey: ["site-data"] });
      toast.success("Gold rate updated");
    },
    onError: () => toast.error("Could not update the gold rate"),
  });

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmed = input.trim();
    if (trimmed === "") {
      setError("");
      return save.mutate(null);
    }
    const next = Number(trimmed);
    if (!Number.isFinite(next) || next <= 0 || next > 10_000_000) return setError("Enter a valid rate in rupees per gram.");
    setError("");
    save.mutate(Math.round(next * 100) / 100);
  }

  return (
    <form onSubmit={onSubmit} className="max-w-lg rounded-2xl border border-border bg-surface-gradient p-6 sm:p-8">
      <h2 className="text-3xl font-semibold">Displayed gold rate</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        24K rate per gram used by the website's gold calculator. Other purities are calculated from it. Leave empty to
        hide the rate.
      </p>
      <p className="mt-5 text-sm text-muted-foreground">Current rate</p>
      <p className="font-display text-5xl font-semibold text-gold-gradient">
        {rate.isPending ? "…" : current == null ? "Not set" : formatINR(current)}
      </p>
      <div className="mt-6">
        <Label htmlFor="gold-rate">New 24K rate per gram (₹)</Label>
        <Input
          id="gold-rate"
          type="number"
          inputMode="decimal"
          min="0"
          step="0.01"
          value={input}
          onChange={(e) => setValue(e.target.value)}
          className="mt-1.5 h-11"
        />
      </div>
      {error ? (
        <p role="alert" className="mt-2 text-sm text-destructive">
          {error}
        </p>
      ) : null}
      <Button type="submit" variant="gold" className="mt-5" disabled={save.isPending || rate.isPending}>
        {save.isPending ? "Saving…" : "Save rate"}
      </Button>
    </form>
  );
}
