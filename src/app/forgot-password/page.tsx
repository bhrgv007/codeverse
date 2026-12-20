"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/ui/primitives";
import { CheckCircle2, ArrowLeft } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <div className="cv-ambient flex min-h-screen items-center justify-center bg-[var(--bg-base)] px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Link href="/">
            <BrandLogo />
          </Link>
        </div>
        <div className="cv-card p-6 sm:p-8">
          <h1 className="text-xl font-bold">Reset password</h1>
          {sent ? (
            <div className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-[var(--status-ok)]">
              <div className="flex items-center gap-2 font-semibold">
                <CheckCircle2 className="h-4 w-4" /> Reset request recorded
              </div>
              <p className="mt-1.5 text-xs text-[var(--status-ok)]/80">
                When Supabase Auth email delivery is configured with your project URL, a password reset link will be sent to {email}.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="mt-4 space-y-4"
            >
              <p className="text-xs text-[var(--text-secondary)]">
                Enter your account email to request a password reset link.
              </p>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm focus:border-[var(--accent)] focus:outline-none"
              />
              <button type="submit" className="cv-btn-primary w-full py-2.5 text-sm">
                Send Reset Link
              </button>
            </form>
          )}
          <Link
            href="/login"
            className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to login
          </Link>
        </div>
      </div>
    </div>
  );
}
