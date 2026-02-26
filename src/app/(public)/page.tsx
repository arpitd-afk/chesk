import Link from "next/link";

const chessPieces = [
  ["♜", "♞", "♝", "♛", "♚", "♝", "♞", "♜"],
  ["♟", "♟", "♟", "♟", "♟", "♟", "♟", "♟"],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["♙", "♙", "♙", "♙", "♙", "♙", "♙", "♙"],
  ["♖", "♘", "♗", "♕", "♔", "♗", "♘", "♖"],
];

const features = [
  {
    icon: "♟",
    title: "Interactive Chessboard",
    desc: "Beautiful, responsive chessboard with legal move validation, annotations, and PGN support.",
    color: "bg-primary-500/10 text-primary-400",
  },
  {
    icon: "🎓",
    title: "Online Classrooms",
    desc: "Live shared boards with coach control, arrows, highlights, and real-time interaction.",
    color: "bg-gold-500/10 text-gold-400",
  },
  {
    icon: "📊",
    title: "Advanced Analytics",
    desc: "Track rating progression, accuracy scores, mistake patterns, and detailed game history.",
    color: "bg-emerald-500/10 text-emerald-400",
  },
  {
    icon: "🏆",
    title: "Tournament System",
    desc: "Swiss, Round Robin, and Knockout formats with auto-pairing and live standings.",
    color: "bg-purple-500/10 text-purple-400",
  },
  {
    icon: "📝",
    title: "Assignments",
    desc: "Create, distribute, and grade chess assignments with PGN-based solutions.",
    color: "bg-red-500/10 text-red-400",
  },
  {
    icon: "👨‍👩‍👧",
    title: "Parent Portal",
    desc: "Parents can monitor attendance, track progress, and view coach feedback.",
    color: "bg-cyan-500/10 text-cyan-400",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="min-h-screen flex items-center relative overflow-hidden pt-20">
        {/* BG Effects */}
        <div className="absolute inset-0">
          <div className="hero-grid-bg absolute inset-0" />
          <div className="absolute w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(64,84,238,0.15),transparent_70%)] -top-24 -right-24 animate-float" />
          <div className="absolute w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(234,179,8,0.1),transparent_70%)] -bottom-12 -left-12 animate-float-delayed" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Text */}
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500/10 border border-primary-500/20 rounded-full text-xs font-medium text-primary-400 mb-6">
                ✨ The #1 Platform for Chess Academies
              </div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1] mb-6 tracking-tight">
                Elevate Your{" "}
                <span className="text-gradient">Chess Academy</span> to the Next
                Level
              </h1>
              <p className="text-lg text-slate-400 leading-relaxed mb-8">
                A powerful, all-in-one platform to manage students, coaches,
                classes, tournaments, and analytics. Transform how you teach and
                learn chess.
              </p>
              <div className="flex flex-wrap gap-4 mb-10">
                <Link
                  href="/register"
                  className="px-8 py-3.5 rounded-xl bg-gradient-to-br from-gold-500 to-gold-600 text-gray-900 font-semibold shadow-lg shadow-gold-500/30 hover:shadow-gold-500/50 hover:-translate-y-0.5 transition-all"
                >
                  Start Free Trial
                </Link>
                <Link
                  href="/features"
                  className="px-8 py-3.5 rounded-xl border border-slate-600/50 text-slate-200 font-semibold hover:border-primary-500 hover:text-primary-400 transition-all"
                >
                  Explore Features →
                </Link>
              </div>
              <div className="flex gap-10">
                {[
                  { value: "500+", label: "Academies" },
                  { value: "50K+", label: "Students" },
                  { value: "1M+", label: "Games Played" },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="font-display text-2xl font-bold text-gradient-gold">
                      {s.value}
                    </div>
                    <div className="text-sm text-slate-500">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chess Board Visual */}
            <div className="hidden lg:flex justify-center items-center relative">
              <div className="w-[420px] h-[420px] glass-card-static p-4 shadow-2xl animate-float">
                <div className="w-full h-full grid grid-cols-8 grid-rows-8 rounded-lg overflow-hidden">
                  {chessPieces.map((row, i) =>
                    row.map((piece, j) => (
                      <div
                        key={`${i}-${j}`}
                        className={`flex items-center justify-center text-xl ${(i + j) % 2 === 0 ? "chess-light" : "chess-dark"}`}
                      >
                        {piece}
                      </div>
                    )),
                  )}
                </div>
              </div>
              {/* Floating cards */}
              <div className="absolute -top-5 -right-8 glass-card-static px-4 py-3 shadow-xl animate-float">
                <div className="flex items-center gap-2">
                  <span className="text-emerald-400 text-lg">▲</span>
                  <div>
                    <div className="text-[0.65rem] text-slate-500">Rating</div>
                    <div className="font-display font-bold text-sm">1847</div>
                  </div>
                </div>
              </div>
              <div className="absolute bottom-10 -left-10 glass-card-static px-4 py-3 shadow-xl animate-float-delayed">
                <div className="flex items-center gap-2">
                  <span className="text-lg">🏆</span>
                  <div>
                    <div className="text-[0.65rem] text-slate-500">
                      Win Rate
                    </div>
                    <div className="font-display font-bold text-sm text-gold-400">
                      73%
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-5 right-5 glass-card-static px-4 py-3 shadow-xl animate-float-delayed-2">
                <div className="flex items-center gap-2">
                  <span className="text-lg">📈</span>
                  <div>
                    <div className="text-[0.65rem] text-slate-500">Streak</div>
                    <div className="font-display font-bold text-sm text-emerald-400">
                      5 Wins
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-extrabold mb-4">
              Everything You Need to{" "}
              <span className="text-gradient">Run a Chess Academy</span>
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              From interactive chessboards to tournament management, we have
              every tool your academy needs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div
                key={i}
                className="glass-card-static p-8 hover:border-slate-600/40 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(64,84,238,0.15)] transition-all duration-300 relative overflow-hidden feature-line"
              >
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-5 ${f.color}`}
                >
                  {f.icon}
                </div>
                <h3 className="font-display text-lg font-bold mb-3">
                  {f.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-gold-500/3 rounded-3xl" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <h2 className="font-display text-3xl md:text-4xl font-extrabold mb-4">
            Ready to <span className="text-gradient-gold">Transform</span> Your
            Academy?
          </h2>
          <p className="text-lg text-slate-400 mb-8 max-w-md mx-auto">
            Join hundreds of chess academies already using ChessMaster to
            deliver world-class chess education.
          </p>
          <div className="flex justify-center gap-4">
            <Link
              href="/register"
              className="px-8 py-3.5 rounded-xl bg-gradient-to-br from-gold-500 to-gold-600 text-gray-900 font-semibold shadow-lg shadow-gold-500/30 hover:shadow-gold-500/50 hover:-translate-y-0.5 transition-all"
            >
              Start Your Free Trial
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3.5 rounded-xl border border-slate-600/50 text-slate-200 font-semibold hover:border-primary-500 transition-all"
            >
              Talk to Sales
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
