"use client";

import { useState, useEffect } from "react";
import Topbar from "@/components/dashboard/Topbar";
import { useSession } from "next-auth/react";

export default function StudentAssignmentsPage() {
  const { data: session } = useSession();
  const [assignments, setAssignments] = useState<any[]>([]);
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedAsn, setSelectedAsn] = useState<any>(null);
  const [submissionData, setSubmissionData] = useState({
    pgn: "",
    solution: "",
  });

  useEffect(() => {
    Promise.all([fetchAssignments(), fetchSubmissions()]).finally(() =>
      setIsLoading(false),
    );
  }, []);

  const fetchAssignments = async () => {
    try {
      const res = await fetch("/api/assignments");
      if (res.ok) setAssignments(await res.json());
    } catch (e) {
      console.error(e);
    }
  };

  const fetchSubmissions = async () => {
    try {
      const res = await fetch("/api/assignments/submissions");
      if (res.ok) setSubmissions(await res.json());
    } catch (e) {
      console.error(e);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/assignments/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          assignmentId: selectedAsn.id,
          ...submissionData,
        }),
      });
      if (res.ok) {
        setSelectedAsn(null);
        setSubmissionData({ pgn: "", solution: "" });
        fetchSubmissions();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const getStatus = (asnId: string) => {
    const sub = submissions.find((s) => s.assignmentId === asnId);
    if (!sub)
      return {
        label: "Pending",
        color: "text-slate-500 bg-slate-500/10 border-slate-700/30",
      };
    if (sub.score !== null)
      return {
        label: `Graded: ${sub.score}`,
        color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
      };
    return {
      label: "Submitted",
      color: "text-primary-400 bg-primary-500/10 border-primary-500/30",
    };
  };

  return (
    <>
      <Topbar
        title="My Assignments"
        subtitle="Complete your homework and track your progress"
      />

      <div className="p-6 lg:p-10 space-y-10 max-w-[1600px] mx-auto">
        {isLoading ? (
          <div className="py-20 text-center glass-card-static">
            <div className="w-10 h-10 border-2 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-[0.65rem] font-black text-slate-600 uppercase tracking-widest">
              Retrieving curriculum...
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {assignments.length === 0 ? (
              <div className="col-span-full py-32 text-center glass-card-static">
                <div className="text-4xl mb-4 opacity-10">📖</div>
                <p className="text-[0.7rem] font-bold text-slate-600 uppercase tracking-widest italic">
                  No pending pedagogical tasks found
                </p>
              </div>
            ) : (
              assignments.map((asn) => {
                const status = getStatus(asn.id);
                return (
                  <div
                    key={asn.id}
                    className="glass-card group p-8 flex flex-col gap-6 relative overflow-hidden transition-all duration-500 hover:-translate-y-1"
                  >
                    {/* Status Pulse Glow */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary-600/5 blur-[50px] rounded-full -translate-y-1/2 translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />

                    <div className="relative z-10 flex justify-between items-start">
                      <div>
                        <h4 className="font-display text-[1.2rem] font-black text-white leading-tight mb-2 group-hover:text-primary-400 transition-colors">
                          {asn.title}
                        </h4>
                        <div className="flex items-center gap-3 text-[0.65rem] font-black text-slate-500 uppercase tracking-widest">
                          <span className="flex items-center gap-1.5">
                            <span className="text-primary-400 opacity-60">
                              🎓
                            </span>{" "}
                            {asn.coach?.name || "Mentor"}
                          </span>
                          <span>·</span>
                          <span className="flex items-center gap-1.5">
                            <span className="text-gold-400 opacity-60">📅</span>{" "}
                            {asn.dueDate
                              ? new Date(asn.dueDate).toLocaleDateString([], {
                                  month: "short",
                                  day: "numeric",
                                })
                              : "Open"}
                          </span>
                        </div>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-xl text-[0.6rem] font-black uppercase tracking-widest border transition-all ${status.color}`}
                      >
                        {status.label}
                      </span>
                    </div>

                    <p className="relative z-10 text-[0.8rem] text-slate-500 font-medium leading-relaxed line-clamp-2 italic">
                      "
                      {asn.description ||
                        "No description provided for this assignment."}
                      "
                    </p>

                    <button
                      onClick={() => setSelectedAsn(asn)}
                      className="relative z-10 w-full py-4 rounded-2xl bg-white/[0.03] border border-white/5 text-[0.7rem] font-black text-slate-400 uppercase tracking-widest hover:bg-primary-600 hover:text-white hover:border-primary-600 transition-all shadow-lg shadow-black/20"
                    >
                      INITIATE CHALLENGE
                    </button>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>

      {/* Submission Modal */}
      {selectedAsn && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[200] flex items-center justify-center p-4 animate-fade-in">
          <div className="glass-card p-0 w-full max-w-2xl shadow-2xl overflow-hidden animate-slide-up">
            <div className="px-8 py-6 border-b border-white/[0.05] flex justify-between items-center bg-white/[0.02]">
              <div>
                <h3 className="font-display text-xl font-black text-white leading-none mb-2">
                  {selectedAsn.title}
                </h3>
                <p className="text-[0.6rem] font-black text-slate-500 uppercase tracking-widest">
                  Pedagogical Unit by {selectedAsn.coach?.name}
                </p>
              </div>
              <button
                onClick={() => setSelectedAsn(null)}
                className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-500 hover:bg-white/5 hover:text-white transition-all active:scale-95"
              >
                ✕
              </button>
            </div>

            <div className="p-8 overflow-y-auto max-h-[70vh] flex flex-col gap-8 custom-scrollbar">
              <div className="space-y-4">
                <h5 className="text-[0.6rem] font-black text-slate-600 uppercase tracking-[0.2em] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                  Mission Directives
                </h5>
                <div className="p-6 bg-white/[0.03] rounded-2xl border border-white/5 text-[0.9rem] text-slate-300 leading-relaxed font-medium">
                  {selectedAsn.instructions ||
                    "Execute the required maneuvers and document your tactical reasoning below for evaluation."}
                </div>
              </div>

              {selectedAsn.pgn && (
                <div className="space-y-4">
                  <h5 className="text-[0.6rem] font-black text-slate-600 uppercase tracking-[0.2em] flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
                    Board Configuration
                  </h5>
                  <div className="p-4 bg-black/40 rounded-xl border border-white/5 font-mono text-[0.7rem] text-primary-400 overflow-x-auto shadow-inner">
                    {selectedAsn.pgn}
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6 pt-2">
                <div className="space-y-3">
                  <label className="text-[0.6rem] font-black text-slate-600 uppercase tracking-[0.2em] px-1">
                    Tactical Solution (FEN/PGN)
                  </label>
                  <textarea
                    value={submissionData.pgn}
                    onChange={(e) =>
                      setSubmissionData({
                        ...submissionData,
                        pgn: e.target.value,
                      })
                    }
                    placeholder="e.g., 1. e4 e5 2. Nf3 Nc6..."
                    className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-5 py-4 text-[0.85rem] text-slate-100 outline-none focus:border-primary-500/50 min-h-[120px] font-mono transition-all placeholder:text-slate-700 shadow-inner"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[0.6rem] font-black text-slate-600 uppercase tracking-[0.2em] px-1">
                    Analytical Annotations
                  </label>
                  <textarea
                    value={submissionData.solution}
                    onChange={(e) =>
                      setSubmissionData({
                        ...submissionData,
                        solution: e.target.value,
                      })
                    }
                    placeholder="Explain the critical variations and tactical themes..."
                    className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-5 py-4 text-[0.85rem] text-slate-100 outline-none focus:border-primary-500/50 min-h-[100px] transition-all placeholder:text-slate-700 shadow-inner"
                  />
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedAsn(null)}
                    className="flex-1 py-4 rounded-2xl border border-white/5 bg-white/[0.02] text-[0.7rem] font-black text-slate-500 uppercase tracking-widest hover:bg-white/5 hover:text-slate-300 transition-all"
                  >
                    ABORT
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-4 rounded-2xl bg-gradient-to-br from-primary-600 to-primary-700 text-white text-[0.7rem] font-black uppercase tracking-widest shadow-xl shadow-primary-500/20 hover:shadow-primary-500/40 hover:-translate-y-0.5 transition-all active:scale-95"
                  >
                    TRANSMIT SOLUTION
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
