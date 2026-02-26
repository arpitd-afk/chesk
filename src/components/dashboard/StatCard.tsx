interface StatCardProps {
  icon: string;
  label: string;
  value: string | number;
  change?: string;
  positive?: boolean;
  color?: string;
}

export default function StatCard({
  icon,
  label,
  value,
  change,
  positive,
  color = "bg-primary-500/10 text-primary-400",
}: StatCardProps) {
  return (
    <div className="glass-card group relative p-6 overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-gold-600/5 blur-[40px] rounded-full -translate-y-1/2 translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

      <div className="flex items-start justify-between mb-4">
        <div
          className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow-inner border border-white/5 bg-white/[0.03] transition-transform duration-500 group-hover:scale-110 group-hover:bg-white/10 ${color}`}
        >
          {icon}
        </div>
        {change && (
          <div
            className={`px-2 py-1 rounded-lg text-[0.65rem] font-black uppercase tracking-widest ${positive ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/10" : "bg-red-500/10 text-red-400 border border-red-500/10"}`}
          >
            {positive ? "↑" : "↓"} {change}
          </div>
        )}
      </div>

      <div className="relative">
        <div className="font-display text-4xl font-black text-white tracking-tight leading-none mb-2">
          {value}
        </div>
        <div className="text-[0.7rem] font-bold text-slate-500 uppercase tracking-[0.15em]">
          {label}
        </div>
      </div>

      {/* Hover Pulse Line */}
      <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-primary-500 to-gold-600 group-hover:w-full transition-all duration-700" />
    </div>
  );
}
