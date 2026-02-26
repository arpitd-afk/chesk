"use client";

import { useState, useEffect } from "react";

export default function NotificationBell() {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [show, setShow] = useState(false);

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 60000); // Poll every minute
    return () => clearInterval(interval);
  }, []);

  const fetchNotifications = async () => {
    try {
      const res = await fetch("/api/notifications");
      if (res.ok) setNotifications(await res.json());
    } catch (e) {
      console.error(e);
    }
  };

  const markRead = async (id: string) => {
    try {
      const res = await fetch("/api/notifications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (res.ok) fetchNotifications();
    } catch (e) {
      console.error(e);
    }
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="relative">
      <button
        onClick={() => setShow(!show)}
        className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all relative group"
      >
        <span className="text-xl group-hover:scale-110 transition-transform">
          🔔
        </span>
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary-600 rounded-full border-2 border-surface-primary text-[0.65rem] font-black text-white flex items-center justify-center shadow-lg shadow-primary-600/30">
            {unreadCount}
          </span>
        )}
      </button>

      {show && (
        <>
          <div
            className="fixed inset-0 z-[100]"
            onClick={() => setShow(false)}
          />
          <div className="absolute top-full right-0 mt-4 w-96 bg-surface-card backdrop-blur-3xl border border-white/5 rounded-3xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.6)] z-[101] overflow-hidden animate-slide-up origin-top-right">
            <div className="px-6 py-5 border-b border-white/[0.03] flex justify-between items-center bg-white/[0.02]">
              <div>
                <h4 className="text-[0.65rem] font-black uppercase tracking-[0.2em] text-slate-500">
                  Notifications
                </h4>
                <p className="text-[0.65rem] font-bold text-gold-600/60 uppercase tracking-widest mt-0.5">
                  Your activity feed
                </p>
              </div>
              {unreadCount > 0 && (
                <span className="px-2 py-1 bg-primary-500/10 text-primary-400 text-[0.6rem] font-black uppercase tracking-widest rounded-lg">
                  {unreadCount} NEW
                </span>
              )}
            </div>

            <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
              {notifications.length === 0 ? (
                <div className="py-16 px-6 text-center">
                  <div className="text-3xl mb-4 opacity-20">📭</div>
                  <div className="text-[0.7rem] font-bold text-slate-500 uppercase tracking-widest italic">
                    All caught up
                  </div>
                </div>
              ) : (
                <div className="divide-y divide-white/[0.02]">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => !n.read && markRead(n.id)}
                      className={`px-6 py-5 cursor-pointer hover:bg-white/[0.02] transition-all flex gap-4 ${!n.read ? "bg-primary-500/[0.02] border-l-2 border-primary-500" : ""}`}
                    >
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                          <h5
                            className={`text-[0.85rem] font-bold ${!n.read ? "text-white" : "text-slate-400"}`}
                          >
                            {n.title}
                          </h5>
                          {!n.read && (
                            <div className="w-1.5 h-1.5 rounded-full bg-primary-500 ring-4 ring-primary-500/10" />
                          )}
                        </div>
                        <p className="text-[0.8rem] text-slate-500 font-medium leading-relaxed mb-2">
                          {n.message}
                        </p>
                        <div className="text-[0.65rem] font-black text-slate-600 uppercase tracking-widest">
                          {new Date(n.createdAt).toLocaleDateString()} ·{" "}
                          {new Date(n.createdAt).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="p-4 bg-white/[0.02] border-t border-white/5">
              <button className="w-full py-3 rounded-2xl bg-white/5 border border-white/5 text-[0.65rem] font-black text-slate-400 uppercase tracking-widest hover:bg-white/10 hover:text-white transition-all">
                VIEW ALL UPDATES
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
