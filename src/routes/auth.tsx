import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";

import { Logo } from "@/components/site/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/lib/backend-client";

export const Route = createFileRoute("/auth")({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { title: "Staff Sign In — Dhanika Gold Company" },
      { name: "description", content: "Sign in to the Dhanika Gold Company admin dashboard." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AuthPage,
});

type Mode = "signin" | "signup" | "forgot";

function GoogleLogo() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" style={{ width: 18, height: 18 }}>
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  // Already signed in (including after returning from Google): go to the dashboard.
  useEffect(() => {
    void supabase.auth.getSession().then(({ data }) => {
      if (data.session) void navigate({ to: "/admin", replace: true });
    });
  }, [navigate]);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setNotice("");
    setBusy(true);
    try {
      if (mode === "signin") {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (error) return setError(error.message);
        await navigate({ to: "/admin", replace: true });
      } else if (mode === "signup") {
        if (password.length < 8) return setError("Password must be at least 8 characters.");
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { emailRedirectTo: `${window.location.origin}/auth` },
        });
        if (error) return setError(error.message);
        if (data.session) await navigate({ to: "/admin", replace: true });
        else setNotice("Check your email and click the confirmation link, then sign in here.");
      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) return setError(error.message);
        setNotice("If that email has an account, a password reset link has been sent.");
      }
    } finally {
      setBusy(false);
    }
  }

  async function googleOAuth() {
    setError("");
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/auth` },
    });
    if (error) setError("Sign-in did not complete. Please try again.");
  }

  const title = mode === "signin" ? "Staff sign in" : mode === "signup" ? "Create staff account" : "Reset password";

  return (
    <div className="relative isolate flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="glow-gold absolute inset-0 -z-10" />
      <div className="w-full max-w-md rounded-3xl border border-gold/40 bg-surface-gradient p-7 sm:p-9">
        <Link to="/" className="flex justify-center">
          <Logo />
        </Link>
        <h1 className="mt-7 text-center text-4xl font-semibold">{title}</h1>
        <p className="mt-2 text-center text-sm text-muted-foreground">
          Admin dashboard access is limited to approved staff accounts.
        </p>

        <form onSubmit={onSubmit} className="mt-7 space-y-4">
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              required
              maxLength={255}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 h-11"
            />
          </div>
          {mode !== "forgot" ? (
            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                autoComplete={mode === "signin" ? "current-password" : "new-password"}
                required
                maxLength={72}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 h-11"
              />
            </div>
          ) : null}
          {error ? (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          ) : null}
          {notice ? (
            <p role="status" className="text-sm text-champagne">
              {notice}
            </p>
          ) : null}
          <Button type="submit" variant="gold" size="xl" className="w-full" disabled={busy}>
            {busy ? "Please wait…" : mode === "signin" ? "Sign in" : mode === "signup" ? "Create account" : "Send reset link"}
          </Button>
        </form>

        {mode !== "forgot" ? (
          <>
            <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
              <span className="h-px flex-1 bg-border" /> OR <span className="h-px flex-1 bg-border" />
            </div>
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => void googleOAuth()}
                className="flex h-11 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full border px-3 text-sm font-medium"
                style={{ background: "#131314", borderColor: "#8E918F", color: "#E3E3E3" }}
              >
                <GoogleLogo /> Continue with Google
              </button>
            </div>
          </>
        ) : null}

        <div className="mt-6 flex flex-wrap justify-between gap-2 text-sm">
          {mode === "signin" ? (
            <>
              <button type="button" className="cursor-pointer text-champagne hover:underline" onClick={() => setMode("forgot")}>
                Forgot password?
              </button>
              <button type="button" className="cursor-pointer text-champagne hover:underline" onClick={() => setMode("signup")}>
                Create account
              </button>
            </>
          ) : (
            <button type="button" className="cursor-pointer text-champagne hover:underline" onClick={() => setMode("signin")}>
              Back to sign in
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
