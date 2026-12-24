"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BrandLogo } from "@/components/ui/primitives";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { ArrowRight } from "lucide-react";

export default function SignupPage() {
  const router = useRouter();
  const { loginDemo, loginSupabase } = useCodeVerse();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      try {
        const { data, error: authErr } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: name || "Learner" } },
        });
        if (authErr) {
          setSubmitting(false);
          setError(authErr.message);
          return;
        }
        if (data?.user?.id) {
          loginSupabase(data.user.id, name || "Learner", email, "student");
          router.push("/dashboard");
          return;
        }
      } catch (err) {
        setSubmitting(false);
        setError(err instanceof Error ? err.message : "Unable to create account right now.");
        return;
      }
    }

    loginDemo("student", name || "Learner", email);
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
          <h1 className="text-xl font-bold text-[var(--text-primary)]">Create your CodeVerse account</h1>
          <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
            Start earning XP, keeping streaks, and learning CS &amp; AI in your preferred language.
          </p>
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="su-name" className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">
                Full Name
              </label>
              <input
                id="su-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Sai Kiran Reddy"
                required
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm focus:border-[var(--accent)] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="su-email" className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">
                Email
              </label>
              <input
                id="su-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm focus:border-[var(--accent)] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="su-pass" className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">
                Password
              </label>
              <input
                id="su-pass"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                minLength={6}
                required
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm focus:border-[var(--accent)] focus:outline-none"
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
              {submitting ? "Creating account..." : "Create Account"} <ArrowRight className="h-4 w-4" />
            </button>
          </form>
          <p className="mt-6 text-center text-xs text-[var(--text-muted)]">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-[var(--accent-text)] hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
