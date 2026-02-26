"use client";

import { useState, useRef, useEffect } from "react";

interface ChatBoxProps {
  messages: { sender: string; text: string; time: string }[];
  onSendMessage: (text: string) => void;
  currentUser: string;
}

export default function ChatBox({
  messages,
  onSendMessage,
  currentUser,
}: ChatBoxProps) {
  const [inputText, setInputText] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (inputText.trim()) {
      onSendMessage(inputText);
      setInputText("");
    }
  };

  return (
    <div className="flex flex-col h-full bg-transparent overflow-hidden">
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto custom-scrollbar p-6 flex flex-col gap-5"
      >
        {messages.map((msg, i) => {
          const isMe = msg.sender === currentUser;
          return (
            <div
              key={i}
              className={`flex flex-col ${isMe ? "items-end" : "items-start"} animate-fade-in`}
            >
              <div className="flex items-center gap-2 mb-2 px-1">
                <span className="text-[0.65rem] font-black text-slate-500 uppercase tracking-widest">
                  {msg.sender}
                </span>
                <div className="w-1 h-1 rounded-full bg-slate-700" />
                <span className="text-[0.65rem] font-bold text-slate-600 uppercase tracking-widest">
                  {msg.time}
                </span>
              </div>
              <div
                className={`max-w-[85%] px-4 py-3 rounded-2xl text-[0.8rem] leading-relaxed shadow-lg ${
                  isMe
                    ? "bg-gradient-to-br from-primary-600 to-primary-700 text-white rounded-tr-none border border-white/10"
                    : "bg-white/[0.03] text-slate-200 rounded-tl-none border border-white/5 backdrop-blur-md"
                }`}
              >
                {msg.text}
              </div>
            </div>
          );
        })}
        {messages.length === 0 && (
          <div className="flex-1 flex flex-col items-center justify-center opacity-20 py-20">
            <div className="text-4xl mb-4">💬</div>
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em]">
              Start the conversation
            </p>
          </div>
        )}
      </div>

      <div className="p-4 bg-white/[0.02] border-t border-white/[0.03]">
        <div className="relative flex items-center">
          <input
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Send a strategy note..."
            className="w-full bg-white/[0.03] border border-white/10 rounded-2xl pl-5 pr-14 py-4 text-[0.85rem] text-slate-100 outline-none focus:border-primary-500/50 focus:bg-white/[0.05] transition-all placeholder:text-slate-600 placeholder:font-bold placeholder:uppercase placeholder:tracking-widest"
          />
          <button
            onClick={handleSend}
            className="absolute right-2 w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 text-white flex items-center justify-center transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary-500/20"
          >
            <span className="text-lg">✈️</span>
          </button>
        </div>
      </div>
    </div>
  );
}
