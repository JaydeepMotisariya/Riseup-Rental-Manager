"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { KeyRound, Mail } from "lucide-react";
import { toast } from "sonner";
import Image from "next/image";
import { Button, Field, Input } from "@/components/shared/ui-kit";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") ?? "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/v1/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const json = await res.json();

      if (!json.success) {
        toast.error(json.error?.message ?? "Authentication failed");
        return;
      }

      router.push(nextPath);
      router.refresh();
    } catch {
      toast.error("Unable to connect. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-2">
      {/* ── Form side ─────────────────────────────────────── */}
      <div className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-20">
        <div className="mx-auto w-full max-w-sm">
          {/* Brand */}
          <div className="mb-10 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary font-display text-lg font-bold text-primary-foreground">
              R
            </div>
            <div>
              <p className="font-display text-lg font-semibold leading-tight">Riseup</p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Rental Manager
              </p>
            </div>
          </div>

          <h1 className="font-display text-2xl font-semibold tracking-tight">Welcome back</h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Sign in to manage your property, tenants, rent and utilities.
          </p>

          <form onSubmit={submit} className="mt-8 space-y-4">
            <Field label="Email">
              <Input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
              />
            </Field>
            <Field label="Password">
              <Input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
              />
            </Field>

            <div className="flex justify-end">
              <button
                type="button"
                className="text-xs font-medium text-primary hover:underline"
              >
                Forgot password?
              </button>
            </div>

            <Button type="submit" disabled={busy} className="w-full">
              {busy ? "Signing in…" : "Sign in"}
            </Button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              or
            </span>
            <div className="h-px flex-1 bg-border" />
          </div>

          {/* Google sign-in (UI only — not yet implemented) */}
          <Button variant="outline" className="w-full opacity-50" disabled>
            <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden>
              <path
                fill="currentColor"
                d="M21.35 11.1H12v2.9h5.35c-.5 2.4-2.55 3.9-5.35 3.9a6 6 0 1 1 0-12c1.5 0 2.9.55 3.95 1.45l2.1-2.1A7.9 7.9 0 1 0 12 19.9c4.55 0 7.9-3.2 7.9-7.9 0-.3-.05-.6-.1-.9Z"
              />
            </svg>
            Continue with Google
          </Button>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            New here?{" "}
            <button
              type="button"
              className="font-medium text-primary hover:underline"
              onClick={() => toast.info("Account creation coming soon.")}
            >
              Create an account
            </button>
          </p>

          {/* Security note */}
          <div className="mt-10 flex items-center gap-4 rounded-xl border border-border bg-muted/40 px-4 py-3 text-[11px] text-muted-foreground">
            <KeyRound className="h-4 w-4 shrink-0" />
            <p>
              Your data is private and encrypted. Banking credentials are never stored — only
              account nicknames.
            </p>
          </div>
        </div>
      </div>

      {/* ── Image side ────────────────────────────────────── */}
      <div className="relative hidden lg:block">
        <Image
          src="/images/auth-side.jpg"
          alt="A warm, modern basement rental apartment"
          fill
          className="object-cover"
          priority
          sizes="50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-12">
          <p className="font-display text-3xl font-semibold leading-snug text-white">
            &ldquo;Everything about my rental, finally in one place.&rdquo;
          </p>
          <p className="mt-3 flex items-center gap-2 text-sm text-white/80">
            <Mail className="h-4 w-4" />
            Rent, utilities, notices and records — no more scattered spreadsheets.
          </p>
        </div>
      </div>
    </div>
  );
}
