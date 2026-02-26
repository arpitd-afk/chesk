"use client";

import { useState, useEffect, use } from "react";
import { useSession } from "next-auth/react";
import ChessBoard from "@/components/chess/ChessBoard";
import GameHistory from "@/components/chess/GameHistory";
import ChatBox from "@/components/chess/ChatBox";
import { Move } from "chess.js";
import Topbar from "@/components/dashboard/Topbar";

export default function ClassroomPage(props: {
  params: Promise<{ id: string }>;
}) {
  const params = use(props.params);
  const { data: session } = useSession();
  const [classData, setClassData] = useState<any>(null);
  const [history, setHistory] = useState<Move[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchClass() {
      try {
        const res = await fetch(`/api/classes/${params.id}`);
        if (res.ok) {
          setClassData(await res.json());
        }
      } catch (e) {
        console.error("Failed to fetch class:", e);
      } finally {
        setIsLoading(false);
      }
    }
    fetchClass();
  }, [params.id]);

  const handleMove = (move: Move, fen: string) => {
    setHistory((prev) => [...prev, move]);
    // In a real app, we would emit this via websocket or POST to update shared state
  };

  const handleSendMessage = (text: string) => {
    const newMessage = {
      sender: session?.user?.name || "Student",
      text,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  if (isLoading)
    return <div className="p-8 text-slate-500">Loading classroom...</div>;

  const isCoach =
    session?.user?.role === "COACH" || session?.user?.role === "ACADEMY_ADMIN";

  return (
    <>
      <Topbar
        title={classData?.title || "Classroom"}
        subtitle={classData?.description || "In-progress chess session"}
      >
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-medium text-emerald-400">LIVE</span>
        </div>
      </Topbar>

      <div className="p-6 lg:p-8 h-[calc(100vh-64px)] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 h-full max-w-[1700px] mx-auto">
          {/* Main Area: Board & History */}
          <div className="flex flex-col gap-8 overflow-hidden">
            <div className="flex flex-col xl:flex-row gap-8 h-full overflow-hidden">
              {/* Board Area */}
              <div className="flex-1 flex flex-col gap-4 min-h-0">
                <div className="flex-1 flex items-center justify-center p-6 bg-surface-card backdrop-blur-3xl border border-white/5 rounded-3xl shadow-2xl relative group overflow-hidden">
                  {/* Zen Shadow Glow */}
                  <div className="absolute inset-0 bg-primary-500/5 blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />

                  <div className="relative z-10 w-full max-w-[600px] aspect-square">
                    <ChessBoard onMove={handleMove} readOnly={!isCoach} />
                  </div>
                </div>

                {/* Mobile History (visible on smaller XL screens) */}
                <div className="xl:hidden h-40">
                  <GameHistory history={history} />
                </div>
              </div>

              {/* History Panel (Desktop) */}
              <div className="hidden xl:block w-[320px] h-full overflow-hidden">
                <div className="h-full glass-card-static overflow-hidden flex flex-col">
                  <div className="px-5 py-4 border-b border-white/[0.03] bg-white/[0.02]">
                    <h3 className="text-[0.65rem] font-black uppercase tracking-[0.2em] text-slate-500">
                      Move Notation
                    </h3>
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <GameHistory history={history} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Area: Chat & Controls */}
          <div className="flex flex-col gap-8 h-full overflow-hidden">
            <div className="flex-1 overflow-hidden glass-card-static flex flex-col border-white/5">
              <div className="px-6 py-5 border-b border-white/[0.03] bg-white/[0.02] flex items-center justify-between">
                <div>
                  <h3 className="text-[0.65rem] font-black uppercase tracking-[0.2em] text-slate-500">
                    Live Communication
                  </h3>
                  <p className="text-[0.6rem] font-bold text-emerald-400 uppercase tracking-widest mt-0.5">
                    Connected · 12 Students
                  </p>
                </div>
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="w-6 h-6 rounded-full border-2 border-surface-card bg-slate-800 text-[0.5rem] flex items-center justify-center font-bold"
                    >
                      U
                    </div>
                  ))}
                  <div className="w-6 h-6 rounded-full border-2 border-surface-card bg-primary-600 text-[0.5rem] flex items-center justify-center font-bold font-display">
                    +9
                  </div>
                </div>
              </div>
              <div className="flex-1 overflow-hidden">
                <ChatBox
                  messages={messages}
                  onSendMessage={handleSendMessage}
                  currentUser={session?.user?.name || "User"}
                />
              </div>
            </div>

            {/* Premium Control Center */}
            <div className="glass-card p-6 border-gold-600/10 transition-all duration-500 hover:border-gold-600/30">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-lg bg-gold-600/10 flex items-center justify-center text-gold-500 text-sm">
                  ⚙️
                </div>
                <div>
                  <h4 className="text-[0.65rem] font-black uppercase tracking-[0.2em] text-white leading-none">
                    Command Center
                  </h4>
                  <p className="text-[0.6rem] font-bold text-slate-500 uppercase tracking-widest mt-1">
                    Session Management
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <button className="flex flex-col items-center justify-center gap-2 p-3 rounded-2xl bg-white/[0.03] border border-white/5 hover:bg-white/10 transition-all group">
                  <span className="text-lg group-hover:scale-110 transition-transform">
                    💾
                  </span>
                  <span className="text-[0.55rem] font-black uppercase tracking-tighter text-slate-400">
                    Save PGN
                  </span>
                </button>
                <button className="flex flex-col items-center justify-center gap-2 p-3 rounded-2xl bg-white/[0.03] border border-white/5 hover:bg-white/10 transition-all group">
                  <span className="text-lg group-hover:scale-110 transition-transform">
                    🔗
                  </span>
                  <span className="text-[0.55rem] font-black uppercase tracking-tighter text-slate-400">
                    Share
                  </span>
                </button>
              </div>

              {isCoach && (
                <button className="w-full py-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-[0.65rem] font-black uppercase tracking-[0.2em] hover:bg-red-500/20 transition-all shadow-lg shadow-red-500/5">
                  Termiante Session
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
