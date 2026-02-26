"use client";

import { useState, useEffect } from "react";
import Topbar from "@/components/dashboard/Topbar";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function CoachDashboard() {
  const params = useParams();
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

      <div className="p-6 lg:p-10 space-y-10 max-w-[1600px] mx-auto">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              label: "Pedagogical Sessions",
              val: classes.length,
              icon: "📅",
              color: "text-primary-400",
            },
            {
              label: "Live Classroom",
              val: classes.filter((c) => c.status === "IN_PROGRESS").length,
              icon: "🟢",
              color: "text-emerald-400",
            },
            {
              label: "Student Reach",
              val: classes.reduce((s, c) => s + (c._count?.students || 0), 0),
              icon: "👥",
              color: "text-gold-400",
            },
            {
              label: "Avg. Engagement",
              val: "94%",
              icon: "✨",
              color: "text-purple-400",
            },
          ].map((s) => (
            <div
              key={s.label}
              className="glass-card-static p-6 flex items-center gap-5"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-xl shadow-inner">
                {s.icon}
              </div>
              <div>
                <div className={`font-display text-2xl font-black ${s.color}`}>
                  {s.val}
                </div>
                <div className="text-[0.65rem] font-black text-slate-500 uppercase tracking-widest">
                  {s.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Sessions List */}
        <div className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <div>
              <h2 className="font-display text-xl font-black text-white tracking-tight">
                Upcoming & Active Sessions
              </h2>
              <p className="text-[0.6rem] font-bold text-slate-500 uppercase tracking-widest mt-1">
                Manage your active pedagogical roadmap
              </p>
            </div>
          </div>

          {isLoading ? (
            <div className="py-20 text-center glass-card-static">
              <div className="w-10 h-10 border-2 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-[0.65rem] font-black text-slate-600 uppercase tracking-widest">
                Compiling schedule...
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {classes.length === 0 ? (
                <div className="glass-card-static p-16 text-center">
                  <div className="text-4xl mb-4 opacity-10">📅</div>
                  <p className="text-[0.7rem] font-bold text-slate-600 uppercase tracking-widest italic">
                    No active sessions found in your curriculum
                  </p>
                </div>
              ) : (
                classes.map((cls) => (
                  <div
                    key={cls.id}
                    className="glass-card group p-6 flex flex-col md:flex-row items-center justify-between gap-6 transition-all duration-500 hover:border-primary-500/30"
                  >
                    <div className="flex items-center gap-8 w-full md:w-auto">
                      <div className="flex flex-col items-center justify-center min-w-[70px] py-2 bg-white/[0.03] border border-white/5 rounded-2xl shadow-inner group-hover:bg-primary-500/5 group-hover:border-primary-500/20 transition-all">
                        <div className="text-[0.8rem] font-black text-primary-400 uppercase tracking-widest">
                          {new Date(cls.startTime).toLocaleDateString([], {
                            month: "short",
                            day: "numeric",
                          })}
                        </div>
                        <div className="text-[0.6rem] font-bold text-slate-500 uppercase tracking-tighter">
                          {new Date(cls.startTime).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-display text-[1.1rem] font-black text-white mb-1 group-hover:text-primary-400 transition-colors">
                          {cls.title}
                        </h4>
                        <div className="flex items-center gap-4 text-[0.65rem] font-black text-slate-500 uppercase tracking-[0.15em]">
                          <span className="flex items-center gap-1.5">
                            <span className="text-primary-400">👥</span>{" "}
                            {cls._count?.students || 0} ENROLLED
                          </span>
                          <span>·</span>
                          <span className="flex items-center gap-1.5">
                            <span className="text-gold-400">⏱️</span> 60m
                            SESSION
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 w-full md:w-auto">
                      <span
                        className={`px-3 py-1 rounded-xl text-[0.6rem] font-black uppercase tracking-widest border transition-all ${
                          cls.status === "IN_PROGRESS"
                            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.1)]"
                            : "bg-white/[0.03] text-slate-500 border-white/5"
                        }`}
                      >
                        {cls.status === "IN_PROGRESS" ? (
                          <span className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            LIVE
                          </span>
                        ) : (
                          cls.status
                        )}
                      </span>
                      <Link
                        href={`/academy/${params.slug}/classes/${cls.id}`}
                        className="flex-1 md:flex-none px-8 py-3.5 rounded-2xl bg-gradient-to-br from-primary-600 to-primary-700 text-white text-[0.7rem] font-black uppercase tracking-widest shadow-xl shadow-primary-500/20 hover:shadow-primary-500/40 hover:-translate-y-0.5 transition-all text-center"
                      >
                        ENTER CLASSROOM
                      </Link>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
