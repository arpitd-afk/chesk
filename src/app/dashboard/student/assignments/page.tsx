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

      <div className="p-8">
        {isLoading ? (
          <div className="text-slate-500">Loading assignments...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {assignments.length === 0 ? (
              <div className="col-span-full glass-card-static p-12 text-center text-slate-500 italic">
                No assignments found. Enjoy your free time!
              </div>
            ) : (
              assignments.map((asn) => {
                const status = getStatus(asn.id);
                return (
                  <div
                    key={asn.id}
                    className="glass-card-static p-6 flex flex-col gap-5 border-l-4 border-l-primary-500/30"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-display font-bold text-base mb-1">
                          {asn.title}
                        </h4>
                        <div className="text-[0.65rem] text-slate-500 font-medium tracking-wide">
                          FROM: {asn.coach?.name} · DUE:{" "}
                          {asn.dueDate
                            ? new Date(asn.dueDate).toLocaleDateString()
                            : "No Limit"}
                        </div>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[0.6rem] font-bold border ${status.color}`}
                      >
                        {status.label}
                      </span>
                    </div>

                    <p className="text-xs text-slate-400 line-clamp-2 italic">
                      "{asn.description}"
                    </p>

                    <button
                      onClick={() => setSelectedAsn(asn)}
                      className="w-full py-2 bg-surface-tertiary border border-slate-700/30 rounded-lg text-xs font-bold hover:bg-white/5 transition-all text-primary-400"
                    >
                      Open Assignment →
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
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-surface-secondary border border-slate-700/30 rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="px-6 py-4 border-b border-slate-700/30 flex justify-between items-center">
              <div>
                <h3 className="font-display font-bold text-lg">
                  {selectedAsn.title}
                </h3>
                <p className="text-[0.7rem] text-slate-500">
                  Assignment by {selectedAsn.coach?.name}
                </p>
              </div>
              <button
                onClick={() => setSelectedAsn(null)}
                className="text-slate-500 hover:text-white transition-all text-xl"
              >
                ✕
              </button>
            </div>

            <div className="p-6 overflow-y-auto max-h-[80vh] flex flex-col gap-6">
              <div className="space-y-2">
                <h5 className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                  Instructions
                </h5>
                <div className="p-4 bg-white/[0.03] rounded-xl border border-white/5 text-sm text-slate-200 leading-relaxed">
                  {selectedAsn.instructions ||
                    "Solve the chess puzzle or answer the questions provided by your coach."}
                </div>
              </div>

              {selectedAsn.pgn && (
                <div className="space-y-2">
                  <h5 className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                    Board Reference (PGN)
                  </h5>
                  <div className="p-3 bg-surface-tertiary rounded-lg border border-slate-700/30 font-mono text-[0.65rem] text-slate-400 overflow-x-auto">
                    {selectedAsn.pgn}
                  </div>
                </div>
              )}

              <form
                onSubmit={handleSubmit}
                className="space-y-4 pt-4 border-t border-slate-700/30"
              >
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                    Your Solution (FEN/PGN)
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
                    className="w-full bg-surface-tertiary border border-slate-700/30 rounded-xl px-4 py-3 text-sm text-slate-100 outline-none focus:border-primary-500 min-h-[100px] font-mono"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                    Notes to Coach
                  </label>
                  <textarea
                    value={submissionData.solution}
                    onChange={(e) =>
                      setSubmissionData({
                        ...submissionData,
                        solution: e.target.value,
                      })
                    }
                    className="w-full bg-surface-tertiary border border-slate-700/30 rounded-xl px-4 py-3 text-sm text-slate-100 outline-none focus:border-primary-500 min-h-[80px]"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedAsn(null)}
                    className="flex-1 py-3 rounded-xl bg-white/5 border border-white/10 text-sm font-bold text-slate-400"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 rounded-xl bg-primary-600 text-white text-sm font-bold shadow-lg shadow-primary-500/20 hover:bg-primary-700 transition-all"
                  >
                    Submit Assignment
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
