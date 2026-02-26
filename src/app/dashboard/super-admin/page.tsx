"use client";

import Topbar from "@/components/dashboard/Topbar";
import StatCard from "@/components/dashboard/StatCard";
import { useState, useEffect } from "react";

const recentActivity = [
  {
    action: "New academy registered",
    detail: "Grand Chess Academy",
    time: "2 min ago",
    icon: "🏫",
  },
  {
    action: "Subscription upgraded",
    detail: "Knight's School — Pro Plan",
    time: "15 min ago",
    icon: "💳",
  },
  {
    action: "New coach added",
    detail: "GM Sasha V. at City Chess",
    time: "1 hour ago",
    icon: "👤",
  },
  {
    action: "Tournament created",
    detail: "Spring Open — Swiss format",
    time: "2 hours ago",
    icon: "🏆",
  },
  {
    action: "Academy suspended",
    detail: "Test Academy (violation)",
    time: "5 hours ago",
    icon: "⚠️",
  },
  {
    action: "Bulk import completed",
    detail: "45 students at ChessKids Pro",
    time: "1 day ago",
    icon: "📤",
  },
];

const topAcademies = [
  {
    name: "Grand Chess Academy",
    students: 187,
    coaches: 8,
    revenue: "$632",
    status: "Active",
  },
  {
    name: "Knight's School",
    students: 145,
    coaches: 6,
    revenue: "$553",
    status: "Active",
  },
  {
    name: "ChessKids Pro",
    students: 98,
    coaches: 4,
    revenue: "$316",
    status: "Active",
  },
  {
    name: "City Chess Club",
    students: 76,
    coaches: 3,
    revenue: "$237",
    status: "Active",
  },
  {
    name: "Pawn Stars Academy",
    students: 54,
    coaches: 2,
    revenue: "$158",
    status: "Trial",
  },
];

export default function SuperAdminDashboard() {
  const [timeRange] = useState("This Month");
  const [stats, setStats] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch("/api/dashboard/super-admin/stats");
        if (res.ok) {
          const data = await res.json();
          setStats(data);
        }
      } catch (error) {
        console.error("Failed to fetch stats:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchStats();
  }, []);

  return (
    <>
      <Topbar
        title="Super Admin Dashboard"
        subtitle="Platform overview and management"
      >
        <div className="px-4 py-2 bg-surface-tertiary border border-slate-700/30 rounded-lg text-sm text-slate-300">
          📅 {timeRange}
        </div>
      </Topbar>

      <div className="p-8">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon="🏫"
            label="Total Academies"
            value={isLoading ? "..." : stats?.academies || 0}
            change={stats?.changes?.academies || "+0 this month"}
            positive
            color="bg-primary-500/10 text-primary-400"
          />
          <StatCard
            icon="👥"
            label="Total Users"
            value={isLoading ? "..." : stats?.users?.toLocaleString() || 0}
            change={stats?.changes?.users || "+0 this month"}
            positive
            color="bg-gold-500/10 text-gold-400"
          />
          <StatCard
            icon="💰"
            label="Monthly Revenue"
            value={
              isLoading ? "..." : `$${stats?.revenue?.toLocaleString() || 0}`
            }
            change={stats?.changes?.revenue || "+0% vs last month"}
            positive
            color="bg-emerald-500/10 text-emerald-400"
          />
          <StatCard
            icon="♟️"
            label="Active Games"
            value={isLoading ? "..." : stats?.activeGames || 0}
            change={stats?.changes?.activeGames || "+0 today"}
            positive
            color="bg-purple-500/10 text-purple-400"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top Academies */}
          <div className="glass-card-static overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-700/30 flex items-center justify-between">
              <h3 className="font-display font-bold">Top Academies</h3>
              <button className="text-xs text-primary-400 hover:text-primary-300 font-medium">
                View All →
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-surface-tertiary">
                    <th className="text-left px-6 py-3 text-[0.7rem] font-semibold uppercase tracking-wider text-slate-500">
                      Academy
                    </th>
                    <th className="text-left px-6 py-3 text-[0.7rem] font-semibold uppercase tracking-wider text-slate-500">
                      Students
                    </th>
                    <th className="text-left px-6 py-3 text-[0.7rem] font-semibold uppercase tracking-wider text-slate-500">
                      Revenue
                    </th>
                    <th className="text-left px-6 py-3 text-[0.7rem] font-semibold uppercase tracking-wider text-slate-500">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {topAcademies.map((a, i) => (
                    <tr
                      key={i}
                      className="border-b border-slate-700/20 last:border-0 hover:bg-white/[0.02] transition-colors"
                    >
                      <td className="px-6 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500/20 to-gold-500/20 flex items-center justify-center text-sm">
                            🏫
                          </div>
                          <span className="text-sm font-medium">{a.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-3.5 text-sm text-slate-400">
                        {a.students}
                      </td>
                      <td className="px-6 py-3.5 text-sm font-medium text-emerald-400">
                        {a.revenue}
                      </td>
                      <td className="px-6 py-3.5">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[0.7rem] font-semibold ${
                            a.status === "Active"
                              ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20"
                              : "bg-gold-500/15 text-gold-400 border border-gold-500/20"
                          }`}
                        >
                          {a.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="glass-card-static overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-700/30 flex items-center justify-between">
              <h3 className="font-display font-bold">Recent Activity</h3>
              <button className="text-xs text-primary-400 hover:text-primary-300 font-medium">
                View All →
              </button>
            </div>
            <div className="divide-y divide-slate-700/20">
              {recentActivity.map((item, i) => (
                <div
                  key={i}
                  className="px-6 py-4 flex items-center gap-4 hover:bg-white/[0.02] transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-surface-tertiary flex items-center justify-center text-lg shrink-0">
                    {item.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium truncate">
                      {item.action}
                    </div>
                    <div className="text-xs text-slate-500 truncate">
                      {item.detail}
                    </div>
                  </div>
                  <div className="text-[0.65rem] text-slate-500 shrink-0 whitespace-nowrap">
                    {item.time}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8">
          <h3 className="font-display font-bold mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: "➕",
                label: "Create Academy",
                desc: "Onboard a new academy",
                color: "from-primary-500/10 to-primary-600/5",
              },
              {
                icon: "💳",
                label: "Manage Plans",
                desc: "Update subscription plans",
                color: "from-gold-500/10 to-gold-600/5",
              },
              {
                icon: "📊",
                label: "View Reports",
                desc: "Platform analytics",
                color: "from-emerald-500/10 to-emerald-600/5",
              },
              {
                icon: "⚙️",
                label: "Settings",
                desc: "Platform configuration",
                color: "from-purple-500/10 to-purple-600/5",
              },
            ].map((action, i) => (
              <button
                key={i}
                className={`p-5 rounded-xl bg-gradient-to-br ${action.color} border border-slate-700/30 text-left hover:border-slate-600/50 hover:-translate-y-0.5 transition-all duration-200`}
              >
                <div className="text-2xl mb-3">{action.icon}</div>
                <div className="text-sm font-semibold mb-0.5">
                  {action.label}
                </div>
                <div className="text-xs text-slate-500">{action.desc}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
