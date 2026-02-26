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

      <div className="p-8">
        <div className="grid grid-cols-1 gap-8">
          {isLoading ? (
            <div className="text-slate-500">Loading tournaments...</div>
          ) : (
            tournaments.map((trn) => (
              <div
                key={trn.id}
                className="glass-card-static overflow-hidden flex flex-col lg:flex-row shadow-xl"
              >
                {/* Event Info */}
                <div className="p-6 flex-1 flex flex-col gap-4 border-b lg:border-b-0 lg:border-r border-white/5">
                  <div className="flex justify-between items-start">
                    <div>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[0.6rem] font-bold border mb-2 inline-block ${
                          trn.status === "UPCOMING"
                            ? "text-primary-400 border-primary-500/30 bg-primary-500/10"
                            : "text-emerald-400 border-emerald-500/30 bg-emerald-500/10"
                        }`}
                      >
                        {trn.status}
                      </span>
                      <h3 className="font-display font-bold text-xl">
                        {trn.name}
                      </h3>
                      <div className="text-xs text-slate-500 mt-1">
                        {trn.description || "Official Academy Chess Tournament"}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4 border-y border-white/5">
                    <div>
                      <div className="text-[0.6rem] text-slate-500 uppercase font-bold tracking-widest mb-1">
                        Date
                      </div>
                      <div className="text-[0.7rem] text-slate-200 font-medium">
                        {new Date(trn.startDate).toLocaleDateString()}
                      </div>
                    </div>
                    <div>
                      <div className="text-[0.6rem] text-slate-500 uppercase font-bold tracking-widest mb-1">
                        Players
                      </div>
                      <div className="text-[0.7rem] text-slate-200 font-medium">
                        {trn._count?.players || 0} / {trn.maxPlayers}
                      </div>
                    </div>
                    <div>
                      <div className="text-[0.6rem] text-slate-500 uppercase font-bold tracking-widest mb-1">
                        Format
                      </div>
                      <div className="text-[0.7rem] text-slate-200 font-medium">
                        {trn.format}
                      </div>
                    </div>
                    <div>
                      <div className="text-[0.6rem] text-slate-500 uppercase font-bold tracking-widest mb-1">
                        Rounds
                      </div>
                      <div className="text-[0.7rem] text-slate-200 font-medium">
                        {trn.rounds} Rounds
                      </div>
                    </div>
                  </div>

                  <div className="pt-2">
                    {isRegistered(trn) ? (
                      <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs bg-emerald-500/5 px-4 py-2 rounded-xl border border-emerald-500/20 w-fit">
                        <span>✓</span> Already Registered
                      </div>
                    ) : (
                      <button
                        onClick={() => handleRegister(trn.id)}
                        disabled={registeringId === trn.id}
                        className="px-8 py-2 bg-primary-600 hover:bg-primary-700 disabled:opacity-50 text-white rounded-xl text-xs font-bold transition-all shadow-lg shadow-primary-500/20"
                      >
                        {registeringId === trn.id
                          ? "Registering..."
                          : "Join Tournament"}
                      </button>
                    )}
                  </div>
                </div>

                {/* Leaderboard Section */}
                <div className="w-full lg:w-[320px] bg-white/[0.01] p-6 flex flex-col gap-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Live Standings
                  </h4>
                  <div className="space-y-3">
                    {trn.players?.length === 0 ? (
                      <div className="py-8 text-center text-[0.7rem] text-slate-600 italic">
                        No players joined yet
                      </div>
                    ) : (
                      trn.players.slice(0, 5).map((entry: any, i: number) => (
                        <div
                          key={entry.id}
                          className="flex items-center justify-between text-xs"
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className={`w-5 h-5 rounded flex items-center justify-center font-bold ${i === 0 ? "bg-gold-500/20 text-gold-400" : "text-slate-500"}`}
                            >
                              {i + 1}
                            </span>
                            <span className="font-medium text-slate-300">
                              {entry.player.name}
                            </span>
                          </div>
                          <div className="font-bold text-primary-400">
                            {entry.score} pts
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                  {trn.players?.length > 5 && (
                    <button className="text-[0.6rem] text-slate-500 hover:text-white transition-all text-center">
                      View Full Standings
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
