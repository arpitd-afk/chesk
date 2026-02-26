"use client";

import { Move } from "chess.js";

interface GameHistoryProps {
  history: Move[];
}

export default function GameHistory({ history }: GameHistoryProps) {
  // Group moves by pairs (White, Black)
  const groupedMoves = [];
  for (let i = 0; i < history.length; i += 2) {
    groupedMoves.push({
      white: history[i],
      black: history[i + 1] || null,
    });
  }

  return (
    <div className="flex flex-col h-full bg-surface-card/30 backdrop-blur-xl border border-white/5 rounded-2xl overflow-hidden shadow-xl">
      <div className="flex-1 overflow-y-auto custom-scrollbar p-3">
        <div className="grid grid-cols-[40px_1fr_1fr] gap-x-1.5 gap-y-1">
          {groupedMoves.length === 0 && (
            <div className="col-span-3 text-center py-16">
              <div className="text-3xl opacity-10 mb-2">♟️</div>
              <div className="text-[0.65rem] font-bold text-slate-600 uppercase tracking-widest italic">
                Awaiting first move
              </div>
            </div>
          )}
          {groupedMoves.map((group, idx) => (
            <div key={idx} className="contents group">
              <div className="flex items-center justify-end pr-2 text-[0.65rem] font-black text-slate-600 font-display">
                {idx + 1}
              </div>
              <div className="px-3 py-2 rounded-xl bg-white/[0.03] border border-white/5 text-[0.8rem] font-bold text-white hover:bg-primary-500/10 hover:text-primary-400 hover:border-primary-500/20 transition-all cursor-pointer flex items-center justify-center shadow-sm">
                {group.white.san}
              </div>
              {group.black ? (
                <div className="px-3 py-2 rounded-xl bg-white/[0.03] border border-white/5 text-[0.8rem] font-bold text-white hover:bg-gold-500/10 hover:text-gold-400 hover:border-gold-500/20 transition-all cursor-pointer flex items-center justify-center shadow-sm">
                  {group.black.san}
                </div>
              ) : (
                <div className="px-3 py-2 rounded-xl bg-white/[0.01] border border-dashed border-white/5"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
