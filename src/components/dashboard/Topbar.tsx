"use client";

import React from "react";
import NotificationBell from "./NotificationBell";
import { useDashboard } from "@/lib/context/DashboardContext";

interface TopbarProps {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}

export default function Topbar({ title, subtitle, children }: TopbarProps) {
  const { toggleSidebar } = useDashboard();

  return (
    <div className="h-16 flex items-center justify-between px-6 lg:px-10 border-b border-white/[0.03] bg-surface-primary/60 backdrop-blur-2xl sticky top-0 z-[44] shadow-sm">
      <div className="flex items-center gap-5 min-w-0">
        <button
          onClick={toggleSidebar}
          className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-white/[0.03] border border-white/10 text-slate-400 hover:text-white transition-all hover:bg-white/10 active:scale-95"
          aria-label="Toggle Sidebar"
        >
          <span className="text-xl">☰</span>
        </button>
        <div className="min-w-0">
          <h1 className="font-display text-base lg:text-xl font-black text-white tracking-tight truncate">
            {title}
          </h1>
          {subtitle && (
            <p className="text-[0.65rem] lg:text-[0.7rem] font-bold text-gold-600/60 uppercase tracking-widest mt-0.5 truncate">
              {subtitle}
            </p>
          )}
        </div>
      </div>
      <div className="flex items-center gap-3 lg:gap-5 shrink-0">
        {children}
        <div className="w-px h-6 bg-white/10 mx-1 hidden sm:block" />
        <NotificationBell />
      </div>
    </div>
  );
}
