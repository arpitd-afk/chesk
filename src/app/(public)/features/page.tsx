import Link from "next/link";

const sections = [
  {
    category: "Chess Board System",
    items: [
      {
        icon: "♟",
        title: "Interactive Chessboard",
        desc: "Beautiful, responsive chess board with drag-and-drop pieces, legal move highlighting, and smooth animations.",
      },
      {
        icon: "✅",
        title: "Move Validation",
        desc: "Built-in chess.js integration ensures only legal moves are allowed, with check/checkmate detection.",
      },
      {
        icon: "📋",
        title: "PGN Support",
        desc: "Full PGN import/export, game recording, and notation display with standard algebraic notation.",
      },
      {
        icon: "🔄",
        title: "Game Replay",
        desc: "Step through any recorded game move by move, with forward and backward navigation.",
      },
      {
        icon: "🎨",
        title: "Board Annotations",
        desc: "Draw arrows, highlight squares, and add comments to explain positions and strategies.",
      },
      {
        icon: "🤖",
        title: "AI Practice",
        desc: "Practice against computer opponents of varying difficulty levels (coming soon).",
      },
    ],
  },
  {
    category: "Online Classroom",
    items: [
      {
        icon: "📺",
        title: "Shared Board View",
        desc: "Coach broadcasts moves to all students in real-time with a synchronized shared chessboard.",
      },
      {
        icon: "🎮",
        title: "Coach Control Mode",
        desc: "Coaches can lock/unlock the board, set up positions, and guide students through lessons.",
      },
      {
        icon: "🙋",
        title: "Student Interaction",
        desc: "Students can request to make moves, ask questions, and participate in the lesson.",
      },
      {
        icon: "💬",
        title: "Live Chat",
        desc: "Built-in classroom chat for questions, discussions, and instant feedback during lessons.",
      },
      {
        icon: "📅",
        title: "Scheduling",
        desc: "Easy class scheduling with calendar integration, reminders, and automated attendance.",
      },
      {
        icon: "📊",
        title: "Attendance Tracking",
        desc: "Automatic attendance recording with join/leave timestamps and detailed reports.",
      },
    ],
  },
  {
    category: "Academy Management",
    items: [
      {
        icon: "👥",
        title: "Multi-Role Users",
        desc: "Support for Super Admins, Academy Admins, Coaches, Students, and Parents.",
      },
      {
        icon: "🏫",
        title: "Multi-Tenant",
        desc: "Each academy operates independently with full data isolation and custom branding.",
      },
      {
        icon: "📤",
        title: "Bulk Import",
        desc: "Import hundreds of students via CSV upload with automatic account creation.",
      },
      {
        icon: "👨‍👩‍👧",
        title: "Parent Linking",
        desc: "Link parent accounts to student profiles for progress monitoring.",
      },
      {
        icon: "📈",
        title: "Performance Analytics",
        desc: "Comprehensive dashboards with rating trends, accuracy scores, and improvement metrics.",
      },
      {
        icon: "🔔",
        title: "Smart Notifications",
        desc: "In-app and email notifications for classes, tournaments, assignments, and achievements.",
      },
    ],
  },
  {
    category: "Tournaments & Competition",
    items: [
      {
        icon: "🏆",
        title: "Multiple Formats",
        desc: "Support for Swiss, Round Robin, and Knockout tournament formats with configurable rules.",
      },
      {
        icon: "🔀",
        title: "Auto Pairing",
        desc: "Intelligent pairing algorithms based on ratings and scores for fair matchups.",
      },
      {
        icon: "📊",
        title: "Live Standings",
        desc: "Real-time tournament standings, leaderboards, and round-by-round results.",
      },
      {
        icon: "🎖️",
        title: "Awards & Achievements",
        desc: "Automatic awards for tournament winners, rating milestones, and streak achievements.",
      },
      {
        icon: "📝",
        title: "Registration",
        desc: "Easy tournament registration with capacity limits and waitlist management.",
      },
      {
        icon: "📅",
        title: "Tournament Calendar",
        desc: "Browse upcoming tournaments, view past results, and track your tournament history.",
      },
    ],
  },
];

export default function FeaturesPage() {
  return (
    <>
      {/* Hero */}
      <section className="min-h-[50vh] flex items-center relative overflow-hidden pt-20">
        <div className="absolute inset-0">
          <div className="hero-grid-bg absolute inset-0" />
        </div>
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500/10 border border-primary-500/20 rounded-full text-xs font-medium text-primary-400 mb-6">
            🚀 Powerful Features
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-black mb-6">
            Built for{" "}
            <span className="text-gradient">Modern Chess Academies</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-xl mx-auto">
            Every tool you need to run a world-class online chess academy, all
            in one beautifully designed platform.
          </p>
        </div>
      </section>

      {/* Feature Sections */}
      {sections.map((section, i) => (
        <section key={i} className={`${i === 0 ? "pt-0" : "pt-20"} pb-20`}>
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="font-display text-3xl font-extrabold text-center mb-12">
              {section.category}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {section.items.map((f, j) => (
                <div
                  key={j}
                  className="glass-card-static p-8 hover:border-slate-600/40 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(64,84,238,0.15)] transition-all duration-300 relative overflow-hidden feature-line"
                >
                  <div className="w-14 h-14 rounded-xl bg-primary-500/10 text-primary-400 flex items-center justify-center text-2xl mb-5">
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
      ))}

      {/* CTA */}
      <section className="py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-gold-500/3 rounded-3xl" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <h2 className="font-display text-3xl md:text-4xl font-extrabold mb-4">
            Start Using <span className="text-gradient-gold">All Features</span>{" "}
            Today
          </h2>
          <p className="text-lg text-slate-400 mb-8 max-w-md mx-auto">
            No credit card required. Start your free 14-day trial.
          </p>
          <Link
            href="/register"
            className="inline-flex px-8 py-3.5 rounded-xl bg-gradient-to-br from-gold-500 to-gold-600 text-gray-900 font-semibold shadow-lg shadow-gold-500/30 hover:shadow-gold-500/50 hover:-translate-y-0.5 transition-all"
          >
            Start Free Trial
          </Link>
        </div>
      </section>
    </>
  );
}
