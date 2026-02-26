"use client";

import { useState, useEffect } from "react";
import Topbar from "@/components/dashboard/Topbar";
import { useSession } from "next-auth/react";

export default function AssignmentsPage() {
  const { data: session } = useSession();
  const [assignments, setAssignments] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    instructions: "",
    dueDate: "",
    pgn: "",
  });

  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = async () => {
    try {
      const res = await fetch("/api/assignments");
      if (res.ok) {
        setAssignments(await res.json());
      }
    } catch (error) {
      console.error("Error fetching assignments:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/assignments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setShowCreate(false);
        setFormData({
          title: "",
          description: "",
          instructions: "",
          dueDate: "",
          pgn: "",
        });
        fetchAssignments();
      }
    } catch (error) {
      console.error("Error creating assignment:", error);
    }
  };

  return (
    <>
      <Topbar
        title="Assignments"
        subtitle="Manage homework and puzzles for your students"
      />

      <div className="p-6 lg:p-10 space-y-10 max-w-[1600px] mx-auto">
        {/* Header & Main Stats */}
        <div className="flex flex-col xl:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="font-display text-3xl font-black text-white tracking-tight">
              Active Curricula
            </h2>
            <p className="text-[0.7rem] font-bold text-slate-500 uppercase tracking-widest mt-1">
              Found {assignments.length} theoretical challenges
            </p>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 glass-card-static px-5 py-3">
              <div className="w-8 h-8 rounded-lg bg-primary-600/10 flex items-center justify-center text-primary-400">
                📊
              </div>
              <div>
                <div className="text-[1rem] font-black text-white">
                  {assignments.reduce(
                    (s, a) => s + (a._count?.submissions || 0),
                    0,
                  )}
                </div>
                <div className="text-[0.55rem] font-black text-slate-600 uppercase tracking-widest leading-none">
                  Global Submissions
                </div>
              </div>
            </div>
            <button
              onClick={() => setShowCreate(true)}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-br from-primary-600 to-primary-700 text-white text-[0.85rem] font-black uppercase tracking-widest shadow-xl shadow-primary-500/20 hover:shadow-primary-500/40 hover:-translate-y-0.5 transition-all"
            >
              + Create Challenge
            </button>
          </div>
        </div>

        {isLoading ? (
          <div className="py-20 text-center">
            <div className="w-12 h-12 border-2 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-[0.65rem] font-black text-slate-600 uppercase tracking-widest">
              Compiling datasets...
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {assignments.length === 0 ? (
              <div className="col-span-full py-32 px-10 text-center glass-card-static group transition-all duration-700 hover:border-white/10">
                <div className="text-5xl mb-6 grayscale opacity-20 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700">
                  📚
                </div>
                <h3 className="font-display text-xl font-black text-white/40 group-hover:text-white/80 mb-2 transition-colors">
                  The Archive is Empty
                </h3>
                <p className="text-[0.7rem] font-bold text-slate-600 uppercase tracking-widest max-w-sm mx-auto">
                  Initiate your pedagogical journey by creating your first
                  homework challenge
                </p>
              </div>
            ) : (
              assignments.map((asn) => (
                <div
                  key={asn.id}
                  className="glass-card group p-8 flex flex-col gap-6 relative overflow-hidden transition-all duration-500 hover:-translate-y-2"
                >
                  {/* Decorative Glow */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary-600/5 blur-[50px] rounded-full -translate-y-1/2 translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />

                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-4">
                      <div className="px-3 py-1 rounded-xl bg-white/[0.03] border border-white/5 text-[0.6rem] font-black text-slate-500 uppercase tracking-widest">
                        PUZZLE GROUP
                      </div>
                      <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-primary-500/10 border border-primary-500/10 text-[0.6rem] font-black text-primary-400 uppercase tracking-widest">
                        <span className="w-1 h-1 rounded-full bg-primary-400 animate-pulse" />
                        {asn._count?.submissions || 0} ACTIVE
                      </div>
                    </div>

                    <h4 className="font-display text-[1.2rem] font-black text-white leading-tight mb-3 group-hover:text-primary-400 transition-colors">
                      {asn.title}
                    </h4>
                    <p className="text-[0.8rem] text-slate-500 font-medium leading-relaxed line-clamp-3 mb-6">
                      {asn.description}
                    </p>
                  </div>

                  <div className="mt-auto pt-6 border-t border-white/[0.03] flex items-center justify-between relative z-10">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-white/[0.03] border border-white/5 flex items-center justify-center text-xs opacity-60">
                        📅
                      </div>
                      <div>
                        <div className="text-[0.55rem] font-black text-slate-600 uppercase tracking-widest leading-none mb-1">
                          Deadline
                        </div>
                        <div className="text-[0.7rem] font-bold text-slate-400">
                          {asn.dueDate
                            ? new Date(asn.dueDate).toLocaleDateString(
                                "en-US",
                                { month: "short", day: "numeric" },
                              )
                            : "Open Ended"}
                        </div>
                      </div>
                    </div>
                    <button className="px-5 py-2.5 rounded-xl bg-white/[0.02] border border-white/5 text-[0.65rem] font-black text-slate-400 uppercase tracking-[0.1em] hover:bg-primary-500 hover:text-white hover:border-primary-500 transition-all shadow-lg active:scale-95">
                      REVIEW REPORTS
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Create Modal */}
      {showCreate && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-surface-secondary border border-slate-700/30 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="px-6 py-4 border-b border-slate-700/30 flex justify-between items-center">
              <h3 className="font-display font-bold text-lg">
                Create Assignment
              </h3>
              <button
                onClick={() => setShowCreate(false)}
                className="text-slate-500 hover:text-white transition-all"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreate} className="p-6 space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Title
                </label>
                <input
                  required
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  className="w-full bg-surface-tertiary border border-slate-700/30 rounded-lg px-4 py-2 text-sm text-slate-100 outline-none focus:border-primary-500"
                  placeholder="e.g., Italian Game Tactics"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="w-full bg-surface-tertiary border border-slate-700/30 rounded-lg px-4 py-2 text-sm text-slate-100 outline-none focus:border-primary-500 min-h-[80px]"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Due Date
                  </label>
                  <input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) =>
                      setFormData({ ...formData, dueDate: e.target.value })
                    }
                    className="w-full bg-surface-tertiary border border-slate-700/30 rounded-lg px-4 py-2 text-sm text-slate-100 outline-none focus:border-primary-500"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    PGN (Optional)
                  </label>
                  <input
                    value={formData.pgn}
                    onChange={(e) =>
                      setFormData({ ...formData, pgn: e.target.value })
                    }
                    className="w-full bg-surface-tertiary border border-slate-700/30 rounded-lg px-4 py-2 text-sm text-slate-100 outline-none focus:border-primary-500 font-mono"
                    placeholder="[Event ...]"
                  />
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowCreate(false)}
                  className="flex-1 py-2 rounded-lg bg-white/5 border border-white/10 text-sm font-bold text-slate-400 hover:text-white transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 rounded-lg bg-primary-600 text-white text-sm font-bold shadow-lg shadow-primary-500/20 hover:bg-primary-700 transition-all"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
