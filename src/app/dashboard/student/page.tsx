"use client";

import { useState, useEffect } from "react";
import Topbar from "@/components/dashboard/Topbar";
import Link from "next/link";

export default function StudentDashboard() {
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

      <div className="p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content: My Classes */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h3 className="font-display font-bold text-lg mb-4 flex items-center gap-2">
                <span>📅</span> Upcoming Classes
              </h3>
              {isLoading ? (
                <div className="text-slate-500">Loading your schedule...</div>
              ) : (
                <div className="space-y-4">
                  {enrolledClasses.length === 0 ? (
                    <div className="glass-card-static p-8 text-center text-slate-500 italic">
                      No upcoming classes found.
                    </div>
                  ) : (
                    enrolledClasses.map((cls) => (
                      <div
                        key={cls.id}
                        className="glass-card-static p-5 flex items-center justify-between group hover:border-primary-500/30 transition-all"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-surface-tertiary border border-slate-700/30 flex items-center justify-center text-lg">
                            ♟️
                          </div>
                          <div>
                            <h4 className="font-display font-bold text-sm">
                              {cls.title}
                            </h4>
                            <div className="text-[0.7rem] text-slate-500 italic">
                              {new Date(cls.startTime).toLocaleDateString()} ·{" "}
                              {new Date(cls.startTime).toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </div>
                          </div>
                        </div>
                        <Link
                          href={`/dashboard/academy/classes/${cls.id}`}
                          className="text-xs font-bold text-primary-400 hover:text-primary-300 transition-all"
                        >
                          Go to Class →
                        </Link>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>

            <div>
              <h3 className="font-display font-bold text-lg mb-4 flex items-center gap-2">
                <span>🎯</span> Recent Assignments
              </h3>
              <div className="glass-card-static p-8 text-center text-slate-500 italic">
                No active assignments to show.
              </div>
            </div>
          </div>

          {/* Sidebar Area: Stats & Quick Acts */}
          <div className="space-y-6">
            {/* Progress Card */}
            <div className="glass-card-static p-6 bg-gradient-to-br from-surface-secondary to-surface-tertiary">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">
                My Rating
              </h4>
              <div className="flex items-end gap-2 mb-6">
                <div className="text-4xl font-bold font-display text-primary-400">
                  1245
                </div>
                <div className="text-xs text-emerald-400 font-bold mb-1">
                  +12
                </div>
              </div>
              <div className="w-full h-1.5 bg-slate-700/50 rounded-full overflow-hidden">
                <div className="h-full w-[65%] bg-primary-500" />
              </div>
              <div className="flex justify-between mt-2 text-[0.6rem] text-slate-500 font-medium uppercase">
                <span>Bronze</span>
                <span>Next: Silver</span>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-col gap-3">
              <Link
                href="/dashboard/student/play"
                className="w-full py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-sm font-bold shadow-lg shadow-primary-500/20 text-center transition-all"
              >
                🚀 Quick Play
              </Link>
              <button className="w-full py-3 bg-white/5 border border-white/10 hover:bg-white/10 text-slate-200 rounded-xl text-sm font-bold text-center transition-all">
                🧩 Solve Puzzles
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
