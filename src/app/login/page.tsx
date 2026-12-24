"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BrandLogo, Badge } from "@/components/ui/primitives";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { ArrowRight, ShieldCheck, User } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { loginDemo, loginSupabase } = useCodeVerse();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 4) {
      setError("Password must be at least 4 characters.");
      return;
    }
    setError("");
    setSubmitting(true);

    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      try {
        const { data, error: authErr } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (authErr || !data?.user) {
          setSubmitting(false);
          setError(authErr?.message || "Invalid email or password. Please try again.");
          return;
        }
        const displayName =
          (data.user.user_metadata?.full_name as string | undefined) ||
          email.split("@")[0].replace(/[._-]/g, " ");
        loginSupabase(data.user.id, displayName, email, "student");
        router.push("/dashboard");
        return;
      } catch (err) {
        setSubmitting(false);
        setError(
          err instanceof Error
            ? err.message
            : "Unable to sign in right now. Please check your connection and retry."
        );
        return;
      }
    }

    const derivedName = email.split("@")[0].replace(/[._-]/g, " ");
    loginDemo("student", derivedName.replace(/\b\w/g, (c) => c.toUpperCase()), email);
    router.push("/dashboard");
  };

  return (
    <main className="cv-ambient flex min-h-screen items-center justify-center bg-[var(--bg-base)] px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Link href="/">
            <BrandLogo />
          </Link>
        </div>
        <div className="cv-card p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-[var(--text-primary)]">Welcome back</h1>
            <Badge variant="cyan">Local / Supabase</Badge>
          </div>
          <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
            Sign in to continue your multilingual coding journey across English, Telugu, Hindi, Tamil, Kannada, and Malayalam. When Supabase env vars are not set, progress persists locally in your browser.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="login-email" className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">
                Email
              </label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor="login-pass" className="text-xs font-medium text-[var(--text-secondary)]">
                  Password
                </label>
                <Link href="/forgot-password" className="text-xs text-[var(--accent-text)] hover:underline">
                  Forgot password?
                </Link>
              </div>
              <input
                id="login-pass"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>
            {error && (
              <p className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-[var(--status-err)]">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={submitting}
              className="cv-btn-primary flex w-full items-center justify-center gap-2 py-2.5 text-sm disabled:opacity-60"
            >
              {submitting ? "Signing in..." : "Log In"} <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="my-5 flex items-center gap-3 text-[11px] text-[var(--text-muted)]">
            <div className="h-px flex-1 bg-[var(--border-subtle)]" />
            <span>or quick start</span>
            <div className="h-px flex-1 bg-[var(--border-subtle)]" />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              onClick={() => {
                loginDemo("student");
                router.push("/dashboard");
              }}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] py-2 text-xs font-semibold hover:bg-[var(--bg-surface-hover)]"
            >
              <User className="h-3.5 w-3.5 text-[var(--accent-text)]" /> Demo Student
            </button>
            <button
              onClick={() => {
                loginDemo("admin");
                router.push("/admin");
              }}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] py-2 text-xs font-semibold hover:bg-[var(--bg-surface-hover)]"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent-text)]" /> Demo Admin
            </button>
          </div>

          <p className="mt-6 text-center text-xs text-[var(--text-muted)]">
            New to CodeVerse?{" "}
            <Link href="/signup" className="font-semibold text-[var(--accent-text)] hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
