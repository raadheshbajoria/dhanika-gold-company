import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { Logo } from "@/components/site/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/lib/backend-client";

export const Route = createFileRoute("/reset-password")({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { title: "Set New Password — Dhanika Gold Company" },
      { name: "description", content: "Set a new password for your Dhanika Gold Company staff account." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    if (password.length < 8) return setError("Password must be at least 8 characters.");
    setBusy(true);
    const { data } = await supabase.auth.getSession();
    if (!data.session) {
      setBusy(false);
      return setError("This reset link is invalid or has expired. Please request a new one.");
    }
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) return setError(error.message);
    await navigate({ to: "/admin", replace: true });
  }

  return (
    <div className="relative isolate flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="glow-gold absolute inset-0 -z-10" />
      <div className="w-full max-w-md rounded-3xl border border-gold/40 bg-surface-gradient p-7 sm:p-9">
        <Link to="/" className="flex justify-center">
          <Logo />
        </Link>
        <h1 className="mt-7 text-center text-4xl font-semibold">Set a new password</h1>
        <form onSubmit={onSubmit} className="mt-7 space-y-4">
          <div>
            <Label htmlFor="new-password">New password</Label>
            <Input
              id="new-password"
              type="password"
              autoComplete="new-password"
              required
              maxLength={72}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 h-11"
            />
          </div>
          {error ? (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          ) : null}
          <Button type="submit" variant="gold" size="xl" className="w-full" disabled={busy}>
            {busy ? "Saving…" : "Save password"}
          </Button>
        </form>
        <p className="mt-6 text-center text-sm">
          <Link to="/auth" className="text-champagne hover:underline">
            Back to sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
