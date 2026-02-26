"use client";

import { useState, useEffect } from "react";
import Topbar from "@/components/dashboard/Topbar";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function StudentDashboard() {
  const params = useParams();
  const [enrolledClasses, setEnrolledClasses] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchMyClasses() {
      try {
        // Enrolled classes for the student
        const res = await fetch("/api/classes"); // For now, we fetch all to show something
        if (res.ok) {
          const data = await res.json();
          setEnrolledClasses(data);
        }
      } catch (error) {
        console.error("Failed to fetch student classes:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchMyClasses();
  }, []);

  return (
    <>
      <Topbar
        title="Student Portal"
        subtitle="Welcome back! Ready for your next move?"
      />

      <div className="p-6 lg:p-10 space-y-10 max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_400px] gap-10">
          {/* Main Content: Academic Roadmap */}
          <div className="space-y-10">
            {/* Enrollment Status / Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="glass-card-static p-6 flex items-center gap-5">
                <div className="w-12 h-12 rounded-2xl bg-primary-600/10 flex items-center justify-center text-xl">
                  🎓
                </div>
                <div>
                  <div className="font-display text-2xl font-black text-white">
                    {enrolledClasses.length}
                  </div>
                  <div className="text-[0.65rem] font-black text-slate-500 uppercase tracking-widest">
                    Active Enrollments
                  </div>
                </div>
              </div>
              <div className="glass-card-static p-6 flex items-center gap-5">
                <div className="w-12 h-12 rounded-2xl bg-gold-600/10 flex items-center justify-center text-xl">
                  🧩
                </div>
                <div>
                  <div className="font-display text-2xl font-black text-white">
                    42
                  </div>
                  <div className="text-[0.65rem] font-black text-slate-500 uppercase tracking-widest">
                    Puzzles Solved
                  </div>
                </div>
              </div>
            </div>

            <section className="space-y-6">
              <div className="flex items-center justify-between px-2">
                <div>
                  <h3 className="font-display text-xl font-black text-white tracking-tight">
                    Academic Schedule
                  </h3>
                  <p className="text-[0.6rem] font-bold text-slate-500 uppercase tracking-widest mt-1">
                    Your upcoming classroom sessions
                  </p>
                </div>
              </div>

              {isLoading ? (
                <div className="py-20 text-center glass-card-static">
                  <div className="w-10 h-10 border-2 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                  <p className="text-[0.65rem] font-black text-slate-600 uppercase tracking-widest">
                    Syncing with registry...
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4">
                  {enrolledClasses.length === 0 ? (
                    <div className="glass-card-static p-16 text-center">
                      <div className="text-4xl mb-4 opacity-10 grayscale">
                        📅
                      </div>
                      <p className="text-[0.7rem] font-bold text-slate-600 uppercase tracking-widest">
                        No scheduled activities found
                      </p>
                    </div>
                  ) : (
                    enrolledClasses.map((cls) => (
                      <div
                        key={cls.id}
                        className="glass-card group p-6 flex flex-col md:flex-row items-center justify-between gap-6 transition-all duration-500 hover:border-primary-500/30"
                      >
                        <div className="flex items-center gap-5 w-full md:w-auto">
                          <div className="w-14 h-14 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-2xl shadow-inner group-hover:scale-110 transition-transform">
                            ♟️
                          </div>
                          <div>
                            <h4 className="font-display text-[1.1rem] font-black text-white mb-1 group-hover:text-primary-400 transition-colors">
                              {cls.title}
                            </h4>
                            <div className="flex items-center gap-3 text-[0.7rem] font-bold text-slate-500 uppercase tracking-widest">
                              <span className="flex items-center gap-1.5">
                                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />{" "}
                                LIVE
                              </span>
                              <span>·</span>
                              <span>
                                {new Date(cls.startTime).toLocaleDateString()}
                              </span>
                              <span>·</span>
                              <span>
                                {new Date(cls.startTime).toLocaleTimeString(
                                  [],
                                  { hour: "2-digit", minute: "2-digit" },
                                )}
                              </span>
                            </div>
                          </div>
                        </div>
                        <Link
                          href={`/academy/${params.slug}/classes/${cls.id}`}
                          className="w-full md:w-auto px-8 py-3.5 rounded-2xl bg-white/[0.03] border border-white/10 text-[0.7rem] font-black text-white uppercase tracking-widest hover:bg-primary-600 hover:border-primary-600 transition-all text-center shadow-lg active:scale-95"
                        >
                          ENTER CLASSROOM
                        </Link>
                      </div>
                    ))
                  )}
                </div>
              )}
            </section>

            <section className="space-y-6">
              <div className="flex items-center justify-between px-2">
                <h3 className="font-display text-xl font-black text-white tracking-tight">
                  Recent Puzzles
                </h3>
                <button className="text-[0.65rem] font-black text-primary-400 uppercase tracking-widest hover:text-white transition-colors">
                  View All →
                </button>
              </div>
              <div className="glass-card-static p-16 text-center">
                <div className="text-4xl mb-4 opacity-10">🎯</div>
                <p className="text-[0.7rem] font-bold text-slate-600 uppercase tracking-widest italic">
                  All assignments are currently complete
                </p>
              </div>
            </section>
          </div>

          {/* Sidebar Area: Competitive Profile */}
          <div className="space-y-10">
            {/* Grandmaster Grade/Rating Card */}
            <div className="glass-card p-8 bg-gradient-to-br from-white/[0.02] to-transparent relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-600/5 blur-[50px] rounded-full -translate-y-1/2 translate-x-1/2" />

              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="text-[0.65rem] font-black text-slate-500 uppercase tracking-[0.2em] mb-6">
                  Competitive Standing
                </div>
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-600/20 to-primary-800/20 border border-primary-500/20 flex items-center justify-center text-4xl mb-6 shadow-2xl relative">
                  🏆
                  <div className="absolute inset-0 bg-primary-500/10 blur-xl rounded-full" />
                </div>
                <div className="flex items-end gap-3 mb-2">
                  <div className="font-display text-5xl font-black text-white tracking-tighter">
                    1245
                  </div>
                  <div className="text-[1rem] font-black text-emerald-400 mb-2">
                    ↑ 12
                  </div>
                </div>
                <div className="text-[0.7rem] font-black text-slate-400 uppercase tracking-widest mb-8">
                  BRONZE II · PROGRESSING
                </div>

                <div className="w-full space-y-3">
                  <div className="h-2 w-full bg-white/[0.03] border border-white/5 rounded-full overflow-hidden p-[1px]">
                    <div
                      className="h-full bg-gradient-to-r from-primary-600 via-primary-400 to-gold-400 rounded-full transition-all duration-1000 shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                      style={{ width: "65%" }}
                    />
                  </div>
                  <div className="flex justify-between text-[0.6rem] font-black text-slate-600 uppercase tracking-widest">
                    <span>1200 ELO</span>
                    <span className="text-gold-500/50">Next: 1300 ELO</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Strategic Actions */}
            <div className="space-y-4">
              <Link
                href={`/academy/${params.slug}/play`}
                className="group relative block w-full p-5 rounded-3xl bg-primary-600 text-white shadow-xl shadow-primary-600/20 transition-all hover:scale-[1.02] hover:shadow-primary-600/40 active:scale-95 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shimmer" />
                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="text-2xl">⚡</span>
                    <div className="text-left">
                      <div className="text-[0.9rem] font-black uppercase tracking-widest">
                        Blitz Arena
                      </div>
                      <div className="text-[0.6rem] font-bold opacity-70">
                        Find opponent instantly
                      </div>
                    </div>
                  </div>
                  <span className="text-xl">→</span>
                </div>
              </Link>

              <button className="w-full p-5 rounded-3xl bg-white/[0.03] border border-white/10 text-slate-200 transition-all hover:bg-white/[0.06] hover:border-white/20 active:scale-95 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <span className="text-2xl text-gold-500">🧩</span>
                  <div className="text-left">
                    <div className="text-[0.9rem] font-black uppercase tracking-widest">
                      Tactics Training
                    </div>
                    <div className="text-[0.6rem] font-bold text-slate-500">
                      Solve daily puzzles
                    </div>
                  </div>
                </div>
                <span className="text-xs font-black text-slate-600">42/50</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
