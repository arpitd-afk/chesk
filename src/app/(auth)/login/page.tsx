"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });
      if (result?.error) setError("Invalid email or password");
      else {
        router.push("/dashboard");
        router.refresh();
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-primary relative overflow-hidden">
      <div className="absolute w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(64,84,238,0.1),transparent_70%)] -top-24 -right-24" />
      <div className="absolute w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(234,179,8,0.05),transparent_70%)] -bottom-24 -left-24" />

      <div className="w-full max-w-md px-4 relative z-10">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-gold-400 flex items-center justify-center text-2xl">
              ♞
            </div>
          </Link>
          <h1 className="font-display text-2xl font-bold mt-4">Welcome Back</h1>
          <p className="text-slate-400 text-sm mt-2">
            Sign in to your chess academy account
          </p>
        </div>

        <div className="glass-card-static p-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {error && (
              <div className="px-4 py-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
                {error}
              </div>
            )}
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
                autoComplete="email"
              />
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-slate-400">
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="text-xs text-primary-400 hover:text-primary-300"
                >
                  Forgot password?
                </Link>
              </div>
              <input
                className="px-4 py-3 bg-surface-tertiary border border-slate-700/30 rounded-lg text-slate-100 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all placeholder:text-slate-600"
                type="password"
                placeholder="••••••••"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className={`w-full px-6 py-3.5 rounded-xl bg-gradient-to-br from-primary-600 to-primary-700 text-white font-semibold shadow-lg shadow-primary-500/30 hover:shadow-primary-500/50 hover:-translate-y-0.5 transition-all ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>
          <div className="text-center mt-6 pt-6 border-t border-slate-700/30 text-sm text-slate-400">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="text-primary-400 font-semibold hover:text-primary-300"
            >
              Create one
            </Link>
          </div>
        </div>

        <div className="glass-card-static px-6 py-3.5 mt-4 text-center">
          <p className="text-xs text-slate-500">
            Demo:{" "}
            <strong className="text-slate-400">admin@chessmaster.com</strong> /{" "}
            <strong className="text-slate-400">password123</strong>
          </p>
        </div>
      </div>
    </div>
  );
}
