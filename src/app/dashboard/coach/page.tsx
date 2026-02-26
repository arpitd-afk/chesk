"use client";

import { useState, useEffect } from "react";
import Topbar from "@/components/dashboard/Topbar";
import Link from "next/link";

export default function CoachDashboard() {
  const [classes, setClasses] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchMyClasses() {
      try {
        // We'll filter classes by coach in the API or handle it here if the API supports it
        const res = await fetch("/api/classes");
        if (res.ok) {
          const data = await res.json();
          setClasses(data);
        }
      } catch (error) {
        console.error("Failed to fetch coach classes:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchMyClasses();
  }, []);

  return (
    <>
      <Topbar
        title="My Classes"
        subtitle="Manage your teaching schedule and sessions"
      />

      <div className="p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="glass-card-static p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-primary-500/10 flex items-center justify-center text-2xl text-primary-400">
              📅
            </div>
            <div>
              <div className="text-2xl font-bold font-display">
                {classes.length}
              </div>
              <div className="text-xs text-slate-500">Total Classes</div>
            </div>
          </div>
          <div className="glass-card-static p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-2xl text-emerald-400">
              🟢
            </div>
            <div>
              <div className="text-2xl font-bold font-display">
                {classes.filter((c) => c.status === "IN_PROGRESS").length}
              </div>
              <div className="text-xs text-slate-500">Live Now</div>
            </div>
          </div>
          <div className="glass-card-static p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gold-500/10 flex items-center justify-center text-2xl text-gold-400">
              👥
            </div>
            <div>
              <div className="text-2xl font-bold font-display">
                {classes.reduce(
                  (acc, curr) => acc + (curr._count?.students || 0),
                  0,
                )}
              </div>
              <div className="text-xs text-slate-500">Total Students</div>
            </div>
          </div>
        </div>

        <h3 className="font-display font-bold text-lg mb-4">
          Upcoming & Active Sessions
        </h3>
        {isLoading ? (
          <div className="text-slate-500">Loading your schedule...</div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {classes.length === 0 ? (
              <div className="glass-card-static p-12 text-center text-slate-500 italic">
                You don't have any classes scheduled yet.
              </div>
            ) : (
              classes.map((cls) => (
                <div
                  key={cls.id}
                  className="glass-card-static p-6 flex items-center justify-between hover:bg-white/[0.02] transition-all"
                >
                  <div className="flex items-center gap-6">
                    <div className="text-center min-w-[60px]">
                      <div className="text-sm font-bold text-primary-400">
                        {new Date(cls.startTime).toLocaleDateString([], {
                          month: "short",
                          day: "numeric",
                        })}
                      </div>
                      <div className="text-[0.65rem] text-slate-500">
                        {new Date(cls.startTime).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-base mb-0.5">
                        {cls.title}
                      </h4>
                      <div className="flex items-center gap-3 text-xs text-slate-500">
                        <span>👥 {cls._count?.students || 0} students</span>
                        <span>⏱️ 60 min</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[0.65rem] font-bold border ${
                        cls.status === "IN_PROGRESS"
                          ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                          : "bg-slate-500/15 text-slate-400 border-slate-700/30"
                      }`}
                    >
                      {cls.status}
                    </span>
                    <Link
                      href={`/dashboard/academy/classes/${cls.id}`}
                      className="px-4 py-2 rounded-lg bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold transition-all shadow-lg shadow-primary-500/20"
                    >
                      Enter Classroom
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </>
  );
}
