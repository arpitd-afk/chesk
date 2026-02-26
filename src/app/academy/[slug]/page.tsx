"use client";

import Topbar from "@/components/dashboard/Topbar";
import StatCard from "@/components/dashboard/StatCard";
import { useState, useEffect } from "react";

const upcomingClasses = [
  {
    title: "Opening Theory — Sicilian Defense",
    coach: "GM Sasha V.",
    time: "Today, 4:00 PM",
    students: 12,
    status: "Starting soon",
  },
  {
    title: "Endgame Fundamentals",
    coach: "IM Robert K.",
    time: "Today, 6:00 PM",
    students: 8,
    status: "Scheduled",
  },
  {
    title: "Tactical Puzzles Workshop",
    coach: "CM Elena M.",
    time: "Tomorrow, 3:00 PM",
    students: 15,
    status: "Scheduled",
  },
  {
    title: "Game Analysis Session",
    coach: "GM Sasha V.",
    time: "Tomorrow, 5:00 PM",
    students: 6,
    status: "Scheduled",
  },
];

const recentGames = [
  {
    white: "Alex S.",
    black: "Maria T.",
    result: "1-0",
    type: "Student vs Student",
    time: "10 min ago",
  },
  {
    white: "GM Sasha V.",
    black: "David L.",
    result: "½-½",
    type: "Coach vs Student",
    time: "25 min ago",
  },
  {
    white: "Emma R.",
    black: "James W.",
    result: "0-1",
    type: "Student vs Student",
    time: "1 hour ago",
  },
  {
    white: "CM Elena M.",
    black: "Sara K.",
    result: "1-0",
    type: "Coach vs Student",
    time: "2 hours ago",
  },
];

const topStudents = [
  { name: "Alex S.", rating: 1847, change: "+45", games: 23 },
  { name: "Maria T.", rating: 1756, change: "+32", games: 19 },
  { name: "David L.", rating: 1698, change: "+28", games: 21 },
  { name: "Emma R.", rating: 1645, change: "+15", games: 17 },
  { name: "James W.", rating: 1612, change: "+22", games: 20 },
];

export default function AcademyDashboard() {
  const [stats, setStats] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch("/api/dashboard/academy/stats");
        if (res.ok) {
          const data = await res.json();
          setStats(data);
        }
      } catch (error) {
        console.error("Failed to fetch academy stats:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchStats();
  }, []);
  return (
    <>
      <Topbar
        title="Academy Dashboard"
        subtitle="Grand Chess Academy — Overview"
      />

      <div className="p-6 lg:p-10 space-y-10 max-w-[1600px] mx-auto">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <StatCard
            icon="🎓"
            label="Total Students"
            value={isLoading ? "..." : stats?.students || 124}
            change="+12% this month"
            positive
            color="text-primary-400"
          />
          <StatCard
            icon="👨‍🏫"
            label="Active Coaches"
            value={isLoading ? "..." : stats?.coaches || 8}
            change="+2 new"
            positive
            color="text-gold-500"
          />
          <StatCard
            icon="📅"
            label="Weekly Classes"
            value={isLoading ? "..." : stats?.classesThisWeek || 42}
            change="+5 vs last"
            positive
            color="text-emerald-400"
          />
          <StatCard
            icon="♟️"
            label="Games Today"
            value={isLoading ? "..." : stats?.gamesToday || 156}
            change="+24% vs avg"
            positive
            color="text-purple-400"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
          {/* Upcoming Classes Section */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-2xl font-black text-white tracking-tight">
                  Active Sessions
                </h2>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">
                  Live and upcoming classroom activities
                </p>
              </div>
              <button className="px-4 py-2 rounded-xl bg-white/[0.03] border border-white/10 text-xs font-bold text-slate-300 hover:bg-white/10 transition-all">
                VIEW SCHEDULE →
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {upcomingClasses.map((cls, i) => (
                <div key={i} className="glass-card p-5 group">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-600/20 to-gold-600/20 border border-white/5 flex items-center justify-center text-xl">
                      ♟️
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[0.6rem] font-black uppercase tracking-widest ${
                        cls.status === "Starting soon"
                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                          : "bg-white/5 text-slate-500 border border-white/10"
                      }`}
                    >
                      {cls.status}
                    </span>
                  </div>
                  <h4 className="font-display text-base font-bold text-white mb-1 group-hover:text-primary-400 transition-colors line-clamp-1">
                    {cls.title}
                  </h4>
                  <p className="text-xs text-slate-500 font-medium mb-4">
                    {cls.coach} · {cls.students} Enrolled
                  </p>
                  <div className="pt-4 border-t border-white/[0.03] flex items-center justify-between">
                    <span className="text-[0.7rem] font-black text-slate-400 uppercase tracking-widest">
                      Starts at {cls.time.split(",")[1]}
                    </span>
                    <button className="text-[0.65rem] font-black text-gold-500 hover:text-gold-400 tracking-tighter">
                      JOIN NOW →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Leaderboard / Top Students */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-2xl font-black text-white tracking-tight">
                  Top Students
                </h2>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">
                  Monthly ranking by rating
                </p>
              </div>
            </div>

            <div className="glass-card overflow-hidden">
              <div className="divide-y divide-white/[0.03]">
                {topStudents.map((s, i) => (
                  <div
                    key={i}
                    className="px-5 py-4 flex items-center gap-4 hover:bg-white/[0.02] transition-colors group"
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-[0.7rem] font-black shrink-0 ${
                        i === 0
                          ? "bg-gold-600 text-black shadow-lg shadow-gold-600/20"
                          : i === 1
                            ? "bg-slate-300 text-black"
                            : i === 2
                              ? "bg-amber-700 text-white"
                              : "bg-white/5 text-slate-500"
                      }`}
                    >
                      {i + 1}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-bold text-white group-hover:text-primary-400 transition-colors truncate">
                        {s.name}
                      </div>
                      <div className="text-[0.65rem] font-bold text-slate-500 uppercase tracking-widest leading-none mt-1">
                        {s.games} games played
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-black text-white">
                        {s.rating}
                      </div>
                      <div className="text-[0.6rem] font-black text-emerald-400 mt-0.5">
                        {s.change}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Global Activity / Recent Games */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-2xl font-black text-white tracking-tight">
                Recent Activity
              </h2>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">
                Latest games within the academy
              </p>
            </div>
          </div>

          <div className="glass-card-static overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px]">
                <thead>
                  <tr className="bg-white/[0.02] text-left">
                    {[
                      "Players",
                      "Result",
                      "Match Type",
                      "Timestamp",
                      "Actions",
                    ].map((h) => (
                      <th
                        key={h}
                        className="px-6 py-5 text-[0.65rem] font-black uppercase tracking-[0.2em] text-slate-500 border-b border-white/[0.03]"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.02]">
                  {recentGames.map((g, i) => (
                    <tr
                      key={i}
                      className="hover:bg-white/[0.01] transition-colors group"
                    >
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="flex -space-x-2">
                            <div className="w-8 h-8 rounded-full bg-slate-800 border-2 border-surface-primary flex items-center justify-center text-[0.65rem] font-bold text-primary-400">
                              W
                            </div>
                            <div className="w-8 h-8 rounded-full bg-slate-200 border-2 border-surface-primary flex items-center justify-center text-[0.65rem] font-bold text-black">
                              B
                            </div>
                          </div>
                          <div>
                            <div className="text-sm font-bold text-white group-hover:text-primary-400 transition-colors">
                              {g.white} vs {g.black}
                            </div>
                            <div className="text-[0.65rem] font-bold text-slate-500 uppercase tracking-widest leading-none mt-1">
                              Standard 10|5
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <span className="font-display font-black text-sm text-gold-500 tracking-tighter">
                          {g.result}
                        </span>
                      </td>
                      <td className="px-6 py-5">
                        <span className="inline-flex px-3 py-1 rounded-full text-[0.6rem] font-black uppercase tracking-widest bg-white/5 text-slate-400 border border-white/5">
                          {g.type}
                        </span>
                      </td>
                      <td className="px-6 py-5 text-[0.7rem] font-bold text-slate-500 tracking-widest uppercase">
                        {g.time}
                      </td>
                      <td className="px-6 py-5">
                        <button className="text-[0.65rem] font-black text-primary-400 hover:text-white transition-colors tracking-widest uppercase">
                          Analyze →
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
