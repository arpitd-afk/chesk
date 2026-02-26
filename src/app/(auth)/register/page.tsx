"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    academyName: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const u = (field: string, value: string) =>
    setForm((p) => ({ ...p, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    if (form.password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) setError(data.error || "Registration failed");
      else router.push("/login?registered=true");
    } catch {
      setError("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-primary relative overflow-hidden py-8">
      <div className="absolute w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(234,179,8,0.08),transparent_70%)] -top-24 -left-24" />

      <div className="w-full max-w-lg px-4 relative z-10">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-gold-400 flex items-center justify-center text-2xl">
              ♞
            </div>
          </Link>
          <h1 className="font-display text-2xl font-bold mt-4">
            Create Your Account
          </h1>
          <p className="text-slate-400 text-sm mt-2">
            Start your 14-day free trial today
          </p>
        </div>

        <div className="glass-card-static p-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {error && (
              <div className="px-4 py-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
                {error}
              </div>
            )}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-400">
                  Full Name
                </label>
                <input
                  className="px-4 py-3 bg-surface-tertiary border border-slate-700/30 rounded-lg text-slate-100 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all placeholder:text-slate-600"
                  type="text"
                  placeholder="John Doe"
                  required
                  value={form.name}
                  onChange={(e) => u("name", e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-400">
                  Academy Name
                </label>
                <input
                  className="px-4 py-3 bg-surface-tertiary border border-slate-700/30 rounded-lg text-slate-100 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all placeholder:text-slate-600"
                  type="text"
                  placeholder="My Chess Academy"
                  required
                  value={form.academyName}
                  onChange={(e) => u("academyName", e.target.value)}
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-slate-400">
                Email Address
              </label>
              <input
                className="px-4 py-3 bg-surface-tertiary border border-slate-700/30 rounded-lg text-slate-100 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all placeholder:text-slate-600"
                type="email"
                placeholder="you@academy.com"
                required
                value={form.email}
                onChange={(e) => u("email", e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-400">
                  Password
                </label>
                <input
                  className="px-4 py-3 bg-surface-tertiary border border-slate-700/30 rounded-lg text-slate-100 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all placeholder:text-slate-600"
                  type="password"
                  placeholder="••••••••"
                  required
                  value={form.password}
                  onChange={(e) => u("password", e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-400">
                  Confirm Password
                </label>
                <input
                  className="px-4 py-3 bg-surface-tertiary border border-slate-700/30 rounded-lg text-slate-100 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all placeholder:text-slate-600"
                  type="password"
                  placeholder="••••••••"
                  required
                  value={form.confirmPassword}
                  onChange={(e) => u("confirmPassword", e.target.value)}
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className={`w-full px-6 py-3.5 rounded-xl bg-gradient-to-br from-gold-500 to-gold-600 text-gray-900 font-semibold shadow-lg shadow-gold-500/30 hover:shadow-gold-500/50 transition-all ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>
            <p className="text-[0.7rem] text-slate-500 text-center">
              By creating an account, you agree to our Terms of Service and
              Privacy Policy.
            </p>
          </form>
          <div className="text-center mt-6 pt-6 border-t border-slate-700/30 text-sm text-slate-400">
            Already have an account?{" "}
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
