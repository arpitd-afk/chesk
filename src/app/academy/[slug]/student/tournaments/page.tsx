"use client";

import { useState, useEffect } from "react";
import Topbar from "@/components/dashboard/Topbar";
import { useSession } from "next-auth/react";

export default function TournamentsPage() {
  const { data: session } = useSession();
  const [tournaments, setTournaments] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [registeringId, setRegisteringId] = useState<string | null>(null);

  useEffect(() => {
    fetchTournaments();
  }, []);

  const fetchTournaments = async () => {
    try {
      const res = await fetch("/api/tournaments");
      if (res.ok) setTournaments(await res.json());
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (tournamentId: string) => {
    setRegisteringId(tournamentId);
    try {
      const res = await fetch("/api/tournaments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tournamentId }),
      });
      if (res.ok) {
        fetchTournaments();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setRegisteringId(null);
    }
  };

  const isRegistered = (tournament: any) => {
    return tournament.players?.some(
      (p: any) => p.playerId === session?.user?.id,
    );
  };

  return (
    <>
      <Topbar
        title="Tournaments"
        subtitle="Join competitive events and track your ranking"
      />

      <div className="p-6 lg:p-10 space-y-10 max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 gap-8">
          {isLoading ? (
            <div className="py-20 text-center glass-card-static">
              <div className="w-10 h-10 border-2 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-[0.65rem] font-black text-slate-600 uppercase tracking-widest">
                Scanning Arena...
              </p>
            </div>
          ) : (
            tournaments.map((trn) => (
              <div
                key={trn.id}
                className="glass-card group overflow-hidden flex flex-col lg:flex-row shadow-2xl transition-all duration-500 hover:border-primary-500/30"
              >
                {/* Immersive Event Header */}
                <div className="p-8 flex-1 flex flex-col gap-6 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-primary-600/5 blur-[80px] rounded-full -translate-y-1/2 translate-x-1/2" />

                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                      <span
                        className={`px-3 py-1 rounded-xl text-[0.6rem] font-black uppercase tracking-[0.2em] border transition-all ${
                          trn.status === "UPCOMING"
                            ? "text-primary-400 border-primary-500/20 bg-primary-500/5 shadow-[0_0_15px_rgba(59,130,246,0.1)]"
                            : "text-emerald-400 border-emerald-500/20 bg-emerald-500/5 shadow-[0_0_15px_rgba(16,185,129,0.1)]"
                        }`}
                      >
                        <span className="flex items-center gap-1.5">
                          <span
                            className={`w-1.5 h-1.5 rounded-full animate-pulse ${trn.status === "UPCOMING" ? "bg-primary-500" : "bg-emerald-500"}`}
                          />
                          {trn.status}
                        </span>
                      </span>
                      <span className="text-[0.6rem] font-black text-slate-600 uppercase tracking-widest">
                        EST. POOL: $1,500
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-black text-white mb-2 group-hover:text-primary-400 transition-colors">
                      {trn.name}
                    </h3>
                    <p className="text-[0.85rem] text-slate-500 font-medium leading-relaxed max-w-2xl">
                      {trn.description ||
                        "The premier competitive arena for aspiring grandmasters. Test your tactical depth in our official sanctioned events."}
                    </p>
                  </div>

                  <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-y border-white/[0.03]">
                    {[
                      {
                        l: "Execution Date",
                        v: new Date(trn.startDate).toLocaleDateString([], {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        }),
                        i: "📅",
                      },
                      {
                        l: "Arena Capacity",
                        v: `${trn._count?.players || 0} / ${trn.maxPlayers}`,
                        i: "⚔️",
                      },
                      { l: "Session Format", v: trn.format, i: "⏱️" },
                      { l: "Total Rounds", v: `${trn.rounds} Stages`, i: "🏆" },
                    ].map((stat) => (
                      <div key={stat.l}>
                        <div className="text-[0.55rem] text-slate-600 uppercase font-black tracking-widest mb-1.5 italic">
                          {stat.l}
                        </div>
                        <div className="text-[0.8rem] text-slate-200 font-bold flex items-center gap-2">
                          <span className="text-xs opacity-40">{stat.i}</span>
                          {stat.v}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="relative z-10 pt-2">
                    {isRegistered(trn) ? (
                      <div className="flex items-center gap-2.5 text-emerald-400 font-black text-[0.65rem] uppercase tracking-widest bg-emerald-500/5 px-6 py-3.5 rounded-2xl border border-emerald-500/20 w-fit">
                        <span className="text-sm">✓</span> CREDENTIALS VERIFIED
                      </div>
                    ) : (
                      <button
                        onClick={() => handleRegister(trn.id)}
                        disabled={registeringId === trn.id}
                        className="px-10 py-4 bg-gradient-to-br from-primary-600 to-primary-700 hover:from-primary-500 hover:to-primary-600 disabled:opacity-50 text-white rounded-2xl text-[0.7rem] font-black uppercase tracking-[0.15em] transition-all shadow-xl shadow-primary-500/20 hover:shadow-primary-500/40 hover:-translate-y-0.5 active:scale-95"
                      >
                        {registeringId === trn.id
                          ? "COMMITTING..."
                          : "JOIN THE ARENA"}
                      </button>
                    )}
                  </div>
                </div>

                {/* Analytical Leaderboard */}
                <div className="w-full lg:w-[360px] bg-white/[0.01] p-8 flex flex-col gap-6 relative">
                  <div className="absolute inset-0 bg-white/[0.01] pointer-events-none" />
                  <div className="relative z-10">
                    <h4 className="text-[0.6rem] font-black uppercase tracking-[0.2em] text-slate-500 mb-6 flex items-center justify-between">
                      LIVE STANDINGS
                      <span className="px-2 py-0.5 bg-gold-500/10 text-gold-500 rounded text-[0.5rem] animate-pulse italic">
                        R1 ACTIVE
                      </span>
                    </h4>

                    <div className="space-y-4">
                      {trn.players?.length === 0 ? (
                        <div className="py-20 text-center text-[0.7rem] text-slate-600 font-bold uppercase tracking-widest opacity-40">
                          PENDING ENTRANTS
                        </div>
                      ) : (
                        trn.players.slice(0, 5).map((entry: any, i: number) => (
                          <div
                            key={entry.id}
                            className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/5 group/item hover:bg-white/[0.04] transition-all"
                          >
                            <div className="flex items-center gap-4">
                              <span
                                className={`w-6 h-6 rounded-lg flex items-center justify-center text-[0.7rem] font-black ${
                                  i === 0
                                    ? "bg-gold-500/20 text-gold-400 shadow-[0_0_10px_rgba(234,179,8,0.2)]"
                                    : i === 1
                                      ? "bg-slate-300/20 text-slate-300"
                                      : i === 2
                                        ? "bg-amber-700/20 text-amber-600"
                                        : "text-slate-600"
                                }`}
                              >
                                {i + 1}
                              </span>
                              <span className="text-[0.8rem] font-bold text-slate-300 group-hover/item:text-white transition-colors">
                                {entry.player.name}
                              </span>
                            </div>
                            <div className="font-display text-[0.85rem] font-black text-primary-400">
                              {entry.score}
                              <span className="text-[0.6rem] text-slate-600 font-bold ml-1">
                                PT
                              </span>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  {trn.players?.length > 5 && (
                    <button className="relative z-10 mt-auto py-3 text-[0.6rem] font-black text-slate-600 hover:text-primary-400 uppercase tracking-widest border border-white/5 rounded-xl hover:bg-white/[0.02] transition-all">
                      VIEW FULL HALL OF FAME
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
