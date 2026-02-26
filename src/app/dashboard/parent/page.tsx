"use client";

import { useState, useEffect } from "react";
import Topbar from "@/components/dashboard/Topbar";

export default function ParentDashboard() {
  const [children, setChildren] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchChildren() {
      try {
        // In a real app, this would fetch children linked to the parent account
        const res = await fetch("/api/users?role=STUDENT"); // Mocking for now
        if (res.ok) {
          const data = await res.json();
          setChildren(data.slice(0, 2)); // Just show first 2 students as mock children
        }
      } catch (error) {
        console.error("Failed to fetch children data:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchChildren();
  }, []);

  return (
    <>
      <Topbar
        title="Parent Dashboard"
        subtitle="Monitor your children's chess journey and progress"
      />

      <div className="p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {isLoading ? (
            <div className="text-slate-500">Loading children data...</div>
          ) : children.length === 0 ? (
            <div className="col-span-2 glass-card-static p-12 text-center text-slate-500 italic">
              No children accounts linked yet. Contact your academy admin.
            </div>
          ) : (
            children.map((child) => (
              <div
                key={child.id}
                className="glass-card-static p-6 flex flex-col gap-6 border-l-4 border-l-primary-500"
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-2xl font-bold shadow-lg shadow-primary-500/20">
                    {child.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl">
                      {child.name}
                    </h3>
                    <div className="text-xs text-slate-500 font-medium tracking-wide flex items-center gap-2">
                      <span>🏆 Rating: {child.rating}</span>
                      <span className="text-slate-700">|</span>
                      <span>📅 Last Active: Today</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-white/5 rounded-xl p-3 text-center border border-white/5">
                    <div className="text-lg font-bold text-primary-400">
                      92%
                    </div>
                    <div className="text-[0.6rem] text-slate-500 uppercase font-bold">
                      Attendance
                    </div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-3 text-center border border-white/5">
                    <div className="text-lg font-bold text-gold-400">12</div>
                    <div className="text-[0.6rem] text-slate-500 uppercase font-bold">
                      Assignments
                    </div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-3 text-center border border-white/5">
                    <div className="text-lg font-bold text-emerald-400">4</div>
                    <div className="text-[0.6rem] text-slate-500 uppercase font-bold">
                      Wins (Wk)
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Recent Activity
                  </h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs p-2 bg-white/[0.02] rounded-lg border border-white/5">
                      <span className="text-slate-300">
                        Joined "Italian Game Basics"
                      </span>
                      <span className="text-slate-500">2h ago</span>
                    </div>
                    <div className="flex items-center justify-between text-xs p-2 bg-white/[0.02] rounded-lg border border-white/5">
                      <span className="text-slate-300">
                        Submitted "Homework #4"
                      </span>
                      <span className="text-slate-500">Yesterday</span>
                    </div>
                  </div>
                </div>

                <button className="w-full py-2 bg-surface-tertiary border border-slate-700/30 rounded-lg text-xs font-bold hover:bg-white/5 transition-all">
                  View Full Report →
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
