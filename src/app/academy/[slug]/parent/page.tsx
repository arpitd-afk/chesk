import { useState, useEffect } from "react";
import Topbar from "@/components/dashboard/Topbar";
import { useParams } from "next/navigation";

export default function ParentDashboard() {
  const params = useParams();
  const [children, setChildren] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchChildren() {
      try {
        const res = await fetch("/api/users?role=STUDENT");
        if (res.ok) {
          const data = await res.json();
          setChildren(data.slice(0, 2));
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
        title="Guardian Portal"
        subtitle="Monitor your children's pedagogical journey and milestones"
      />

      <div className="p-6 lg:p-10 space-y-10 max-w-[1600px] mx-auto">
        {isLoading ? (
          <div className="py-20 text-center glass-card-static">
            <div className="w-10 h-10 border-2 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-[0.65rem] font-black text-slate-600 uppercase tracking-widest">
              Generating reports...
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
            {children.length === 0 ? (
              <div className="col-span-full py-32 px-10 text-center glass-card-static">
                <div className="text-4xl mb-4 opacity-10">👪</div>
                <p className="text-[0.7rem] font-bold text-slate-600 uppercase tracking-widest italic">
                  No children accounts linked to this profile
                </p>
              </div>
            ) : (
              children.map((child) => (
                <div
                  key={child.id}
                  className="glass-card group p-8 flex flex-col gap-8 relative overflow-hidden transition-all duration-500 hover:-translate-y-1"
                >
                  {/* Decorative Profile Glow */}
                  <div className="absolute top-0 right-0 w-48 h-48 bg-primary-600/5 blur-[60px] rounded-full -translate-y-1/2 translate-x-1/2" />

                  <div className="flex items-center gap-6 relative z-10">
                    <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-primary-600/20 to-primary-800/20 border border-primary-500/20 flex items-center justify-center text-3xl font-black shadow-inner group-hover:scale-105 transition-transform duration-500">
                      {child.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-black text-white mb-1 group-hover:text-primary-400 transition-colors">
                        {child.name}
                      </h3>
                      <div className="flex items-center gap-4 text-[0.65rem] font-black uppercase tracking-widest">
                        <span className="flex items-center gap-1.5">
                          <span className="text-gold-400">🏆</span>{" "}
                          {child.rating || 1200} ELO
                        </span>
                        <span className="text-slate-800">·</span>
                        <span className="flex items-center gap-1.5">
                          <span className="text-emerald-400">✨</span> ACTIVE
                          TODAY
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Core Metrics Grid */}
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      {
                        label: "Attendance",
                        val: "92%",
                        color: "text-primary-400",
                        bg: "bg-primary-500/5",
                      },
                      {
                        label: "Assignments",
                        val: "12",
                        color: "text-gold-400",
                        bg: "bg-gold-500/5",
                      },
                      {
                        label: "Weekly Wins",
                        val: "4",
                        color: "text-emerald-400",
                        bg: "bg-emerald-500/5",
                      },
                    ].map((m) => (
                      <div
                        key={m.label}
                        className={`${m.bg} border border-white/5 rounded-2xl p-4 text-center shadow-inner`}
                      >
                        <div
                          className={`font-display text-xl font-black ${m.color}`}
                        >
                          {m.val}
                        </div>
                        <div className="text-[0.55rem] font-black text-slate-600 uppercase tracking-widest leading-none mt-1">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Feed Section */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between px-1">
                      <h4 className="text-[0.65rem] font-black text-slate-500 uppercase tracking-[0.2em]">
                        Pedagogical Log
                      </h4>
                      <div className="w-12 h-[1px] bg-white/5" />
                    </div>
                    <div className="space-y-3">
                      {[
                        {
                          act: "Analyzed 'Italian Game' structures",
                          time: "2h ago",
                        },
                        {
                          act: "Certified completion of 'Tactics 101'",
                          time: "Yesterday",
                        },
                      ].map((log, i) => (
                        <div
                          key={i}
                          className="flex items-center justify-between px-4 py-3 bg-white/[0.02] border border-white/5 rounded-xl group/item hover:bg-white/[0.04] transition-all"
                        >
                          <span className="text-[0.75rem] font-medium text-slate-300 group-hover/item:text-white transition-colors">
                            {log.act}
                          </span>
                          <span className="text-[0.6rem] font-black text-slate-600 uppercase tracking-tighter">
                            {log.time}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button className="w-full py-4 rounded-2xl border border-white/5 bg-white/[0.03] text-[0.7rem] font-black text-slate-400 uppercase tracking-widest hover:bg-primary-600 hover:text-white hover:border-primary-600 transition-all shadow-lg shadow-black/20">
                    EXECUTIVE PERFORMANCE REPORT
                  </button>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </>
  );
}
