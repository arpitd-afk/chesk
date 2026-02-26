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

      <div className="p-8 h-[calc(100vh-80px)] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8 h-full">
          {/* Board Area */}
          <div className="flex flex-col gap-6 items-center justify-center bg-surface-secondary border border-slate-700/30 rounded-2xl shadow-xl p-8 overflow-hidden">
            <ChessBoard initialFen={fen} onMove={handleMove} />

            <div className="flex gap-4 mt-6">
              <button
                onClick={resetGame}
                className="px-6 py-2 bg-white/5 border border-white/10 rounded-lg text-sm font-bold hover:bg-white/10 transition-all"
              >
                🔄 Reset Board
              </button>
              <button className="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg text-sm font-bold shadow-lg shadow-primary-500/20 transition-all">
                💾 Save Position
              </button>
            </div>
          </div>

          {/* Sidebar Area */}
          <div className="flex flex-col gap-6 overflow-hidden">
            <div className="flex-1 overflow-hidden">
              <GameHistory history={history} />
            </div>

            <div className="glass-card-static p-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Engine Support
              </h4>
              <div className="p-3 bg-white/5 rounded-lg border border-white/5 italic text-[0.7rem] text-slate-400">
                "Stockfish integration coming soon in Phase 2."
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
