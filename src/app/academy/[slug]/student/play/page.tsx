"use client";

import { useState } from "react";
import ChessBoard from "@/components/chess/ChessBoard";
import GameHistory from "@/components/chess/GameHistory";
import Topbar from "@/components/dashboard/Topbar";
import { Move } from "chess.js";

export default function StudentPlayPage() {
  const [history, setHistory] = useState<Move[]>([]);
  const [fen, setFen] = useState("start");

  const handleMove = (move: Move, newFen: string) => {
    setHistory((prev) => [...prev, move]);
    setFen(newFen);
  };

  const resetGame = () => {
    setFen("start");
    setHistory([]);
  };

  return (
    <>
      <Topbar
        title="Practice Area"
        subtitle="Hone your skills with solo practice sessions"
      />

      <div className="p-6 lg:p-10 h-[calc(100vh-100px)] overflow-hidden max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_360px] gap-10 h-full">
          {/* Enhanced Board Container */}
          <div className="relative glass-card flex flex-col items-center justify-center p-8 bg-surface-secondary/30 overflow-hidden group">
            <div className="absolute inset-0 bg-primary-600/5 blur-[100px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />

            <div className="relative z-10 w-full max-w-[600px] aspect-square shadow-2xl shadow-black/40 rounded-xl overflow-hidden border border-white/5">
              <ChessBoard initialFen={fen} onMove={handleMove} />
            </div>

            <div className="relative z-10 flex gap-4 mt-10">
              <button
                onClick={resetGame}
                className="px-8 py-3.5 rounded-2xl bg-white/[0.03] border border-white/5 text-[0.7rem] font-black text-slate-400 uppercase tracking-widest hover:bg-white/10 hover:text-white transition-all shadow-lg active:scale-95"
              >
                🔄 RESTART SESSION
              </button>
              <button className="px-8 py-3.5 rounded-2xl bg-gradient-to-br from-primary-600 to-primary-700 text-white text-[0.7rem] font-black uppercase tracking-widest shadow-xl shadow-primary-500/20 hover:shadow-primary-500/40 hover:-translate-y-0.5 transition-all active:scale-95">
                💾 ARCHIVE POSITION
              </button>
            </div>
          </div>

          {/* Analytical Sidebar */}
          <div className="flex flex-col gap-8 overflow-hidden">
            <div className="flex-1 overflow-hidden glass-card-static p-1">
              <GameHistory history={history} />
            </div>

            <div className="glass-card-static p-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary-500/5 blur-[40px] rounded-full translate-x-1/2 -translate-y-1/2" />
              <h4 className="text-[0.6rem] font-black uppercase tracking-[0.2em] text-slate-500 mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
                NEURAL ENGINE SUPPORT
              </h4>
              <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl italic text-[0.75rem] text-slate-400 leading-relaxed font-medium">
                "Deep analytical Stockfish integration is prioritized for the
                upcoming architecture phase."
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
