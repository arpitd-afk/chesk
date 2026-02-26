"use client";

import { useState } from "react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-primary relative overflow-hidden">
      <div className="absolute w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(64,84,238,0.08),transparent_70%)] -top-24 -right-24" />

      <div className="w-full max-w-md px-4 relative z-10">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-gold-400 flex items-center justify-center text-2xl">
              ♞
            </div>
          </Link>
          <h1 className="font-display text-2xl font-bold mt-4">
            Reset Password
          </h1>
          <p className="text-slate-400 text-sm mt-2">
            Enter your email to receive a reset link
          </p>
        </div>

        <div className="glass-card-static p-8">
          {submitted ? (
            <div className="text-center py-6">
              <div className="text-5xl mb-4">📧</div>
              <h3 className="font-display font-bold text-lg mb-2">
                Check Your Email
              </h3>
              <p className="text-sm text-slate-400 mb-6">
                If an account exists for {email}, we&apos;ve sent a password
                reset link.
              </p>
              <Link
                href="/login"
                className="inline-flex px-6 py-3 rounded-xl bg-gradient-to-br from-primary-600 to-primary-700 text-white text-sm font-semibold shadow-lg shadow-primary-500/30 transition-all"
              >
                Back to Login
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-400">
                  Email Address
                </label>
                <input
                  className="px-4 py-3 bg-surface-tertiary border border-slate-700/30 rounded-lg text-slate-100 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all placeholder:text-slate-600"
                  type="email"
                  placeholder="you@academy.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <button
                type="submit"
                className="w-full px-6 py-3.5 rounded-xl bg-gradient-to-br from-primary-600 to-primary-700 text-white font-semibold shadow-lg shadow-primary-500/30 hover:shadow-primary-500/50 transition-all"
              >
                Send Reset Link
              </button>
            </form>
          )}
          <div className="text-center mt-6 pt-6 border-t border-slate-700/30 text-sm text-slate-400">
            Remember your password?{" "}
            <Link
              href="/login"
              className="text-primary-400 font-semibold hover:text-primary-300"
            >
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
