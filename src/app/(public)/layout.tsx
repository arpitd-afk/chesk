"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 py-4 transition-all duration-300 backdrop-blur-xl ${
          scrolled
            ? "bg-surface-primary/95 border-b border-slate-700/30"
            : "bg-surface-primary/70"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-3 font-display font-bold text-xl"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-gold-400 flex items-center justify-center text-lg">
                ♞
              </div>
              <span>ChessMaster</span>
            </Link>

            <ul className="hidden md:flex items-center gap-8 list-none">
              {[
                { href: "/", label: "Home" },
                { href: "/features", label: "Features" },
                { href: "/pricing", label: "Pricing" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`relative text-sm font-medium transition-colors nav-link-underline ${
                      pathname === link.href
                        ? "text-slate-100"
                        : "text-slate-400 hover:text-slate-100"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-3">
              <Link
                href="/login"
                className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
              >
                Log In
              </Link>
              <Link
                href="/register"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-br from-gold-500 to-gold-600 text-gray-900 text-sm font-semibold shadow-lg shadow-gold-500/30 hover:shadow-gold-500/50 hover:-translate-y-0.5 transition-all"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main>{children}</main>

      {/* Footer */}
      <footer className="border-t border-slate-700/30 bg-surface-secondary pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 font-display font-bold text-lg mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-gold-400 flex items-center justify-center text-sm">
                  ♞
                </div>
                ChessMaster
              </div>
              <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
                The ultimate platform for online chess academies. Manage your
                entire chess school with ease.
              </p>
            </div>
            {[
              {
                title: "Platform",
                links: [
                  { l: "Features", h: "/features" },
                  { l: "Pricing", h: "/pricing" },
                  { l: "Contact", h: "/contact" },
                ],
              },
              {
                title: "Resources",
                links: [
                  { l: "Documentation", h: "#" },
                  { l: "API Reference", h: "#" },
                  { l: "Blog", h: "#" },
                ],
              },
              {
                title: "Legal",
                links: [
                  { l: "Privacy Policy", h: "#" },
                  { l: "Terms of Service", h: "#" },
                  { l: "Cookie Policy", h: "#" },
                ],
              },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="text-xs font-semibold uppercase tracking-widest mb-4">
                  {col.title}
                </h4>
                <ul className="flex flex-col gap-3 list-none">
                  {col.links.map((lk) => (
                    <li key={lk.l}>
                      <Link
                        href={lk.h}
                        className="text-sm text-slate-400 hover:text-primary-400 transition-colors"
                      >
                        {lk.l}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="pt-8 border-t border-slate-700/30 flex items-center justify-between text-xs text-slate-500">
            <span>© 2026 ChessMaster Academy. All rights reserved.</span>
            <span>Built with ♟ for chess lovers</span>
          </div>
        </div>
      </footer>
    </>
  );
}
