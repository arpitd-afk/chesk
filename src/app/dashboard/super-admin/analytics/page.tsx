"use client";

import Topbar from "@/components/dashboard/Topbar";
import { useState, useEffect } from "react";

export default function AnalyticsPage() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    async function fetchStats() {
      const res = await fetch("/api/dashboard/super-admin/stats");
      if (res.ok) setStats(await res.json());
    }
    fetchStats();
  }, []);

  return (
    <>
      <Topbar
        title="Platform Analytics"
        subtitle="Deep dive into system-wide performance and engagement"
      />

      <div className="p-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <StatCard
            title="Total Users"
            value={stats?.totalUsers || "..."}
            icon="👥"
            color="primary"
          />
          <StatCard
            title="Active Academies"
            value={stats?.totalAcademies || "..."}
            icon="🏫"
            color="emerald"
          />
          <StatCard
            title="Monthly Growth"
            value="+12%"
            icon="📈"
            color="gold"
          />
          <StatCard
            title="Server Uptime"
            value="99.9%"
            icon="⚡"
            color="indigo"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="glass-card-static p-6 h-[400px] flex flex-col">
            <h3 className="font-display font-bold text-lg mb-6">
              User Acquisition (Last 6 Months)
            </h3>
            <div className="flex-1 flex items-end gap-4 px-4 pb-4">
              {[45, 62, 58, 81, 95, 120].map((v, i) => (
                <div
                  key={i}
                  className="flex-1 flex flex-col items-center gap-2"
                >
                  <div
                    className="w-full bg-gradient-to-t from-primary-600 to-primary-400 rounded-t-lg transition-all duration-1000"
                    style={{ height: `${(v / 120) * 100}%` }}
                  />
                  <span className="text-[0.6rem] text-slate-500 font-bold uppercase">
                    M{i + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card-static p-6 h-[400px] flex flex-col">
            <h3 className="font-display font-bold text-lg mb-6">
              Revenue Distribution
            </h3>
            <div className="flex-1 flex items-center justify-center">
              <div className="relative w-48 h-48 rounded-full border-[16px] border-surface-tertiary flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-[16px] border-primary-500 border-l-transparent border-b-transparent rotate-45" />
                <div className="text-center">
                  <div className="text-2xl font-bold font-display">$4.2k</div>
                  <div className="text-[0.6rem] text-slate-500 uppercase font-bold">
                    This Month
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="flex items-center gap-2 text-[0.7rem] text-slate-400">
                <div className="w-2 h-2 rounded-full bg-primary-500" />{" "}
                Subscription Plans (65%)
              </div>
              <div className="flex items-center gap-2 text-[0.7rem] text-slate-400">
                <div className="w-2 h-2 rounded-full bg-surface-tertiary" />{" "}
                Service Fees (35%)
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function StatCard({ title, value, icon, color }: any) {
  const colors: any = {
    primary:
      "from-primary-500/10 to-primary-700/5 text-primary-400 border-primary-500/20",
    emerald:
      "from-emerald-500/10 to-emerald-700/5 text-emerald-400 border-emerald-500/20",
    gold: "from-gold-500/10 to-gold-700/5 text-gold-400 border-gold-500/20",
    indigo:
      "from-indigo-500/10 to-indigo-700/5 text-indigo-400 border-indigo-500/20",
  };

  return (
    <div
      className={`glass-card-static p-6 bg-gradient-to-br ${colors[color]} flex flex-col gap-4`}
    >
      <div className="flex justify-between items-start">
        <span className="text-2xl">{icon}</span>
        <span className="text-[0.6rem] font-bold uppercase tracking-wider text-slate-500">
          Live
        </span>
      </div>
      <div>
        <div className="text-2xl font-bold font-display text-slate-100">
          {value}
        </div>
        <div className="text-[0.7rem] font-medium text-slate-500">{title}</div>
      </div>
    </div>
  );
}
