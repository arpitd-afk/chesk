"use client";

import Topbar from "@/components/dashboard/Topbar";
import { useState } from "react";

const academies = [
  {
    id: 1,
    name: "Grand Chess Academy",
    slug: "grand-chess",
    email: "admin@grandchess.com",
    students: 187,
    coaches: 8,
    plan: "Enterprise",
    status: "ACTIVE",
    created: "2025-06-15",
  },
  {
    id: 2,
    name: "Knight's School",
    slug: "knights-school",
    email: "info@knights.com",
    students: 145,
    coaches: 6,
    plan: "Pro",
    status: "ACTIVE",
    created: "2025-08-22",
  },
  {
    id: 3,
    name: "ChessKids Pro",
    slug: "chesskids",
    email: "hello@chesskids.com",
    students: 98,
    coaches: 4,
    plan: "Pro",
    status: "ACTIVE",
    created: "2025-10-10",
  },
  {
    id: 4,
    name: "City Chess Club",
    slug: "city-chess",
    email: "city@chess.com",
    students: 76,
    coaches: 3,
    plan: "Starter",
    status: "ACTIVE",
    created: "2025-11-05",
  },
  {
    id: 5,
    name: "Pawn Stars Academy",
    slug: "pawn-stars",
    email: "pawn@stars.com",
    students: 54,
    coaches: 2,
    plan: "Starter",
    status: "TRIAL",
    created: "2026-01-20",
  },
  {
    id: 6,
    name: "Test Academy",
    slug: "test-academy",
    email: "test@test.com",
    students: 12,
    coaches: 1,
    plan: "Starter",
    status: "SUSPENDED",
    created: "2026-02-01",
  },
];

export default function AcademiesPage() {
  const [search, setSearch] = useState("");
  const [showCreate, setShowCreate] = useState(false);

  const filtered = academies.filter(
    (a) =>
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.email.toLowerCase().includes(search.toLowerCase()),
  );

  const statusColors: Record<string, string> = {
    ACTIVE: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
    TRIAL: "bg-gold-500/15 text-gold-400 border-gold-500/20",
    SUSPENDED: "bg-red-500/15 text-red-400 border-red-500/20",
    PENDING: "bg-blue-500/15 text-blue-400 border-blue-500/20",
  };

  const planColors: Record<string, string> = {
    Starter: "bg-slate-500/15 text-slate-400 border-slate-500/20",
    Pro: "bg-primary-500/15 text-primary-400 border-primary-500/20",
    Enterprise: "bg-gold-500/15 text-gold-400 border-gold-500/20",
  };

  return (
    <>
      <Topbar title="Academies" subtitle="Manage all registered academies">
        <button
          onClick={() => setShowCreate(true)}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-br from-primary-600 to-primary-700 text-white text-sm font-semibold shadow-lg shadow-primary-500/30 hover:shadow-primary-500/50 transition-all"
        >
          + Create Academy
        </button>
      </Topbar>

      <div className="p-8">
        {/* Search & Filters */}
        <div className="flex items-center gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
              🔍
            </span>
            <input
              className="w-full pl-10 pr-4 py-2.5 bg-surface-tertiary border border-slate-700/30 rounded-lg text-sm text-slate-100 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all placeholder:text-slate-600"
              placeholder="Search academies..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            {["All", "Active", "Trial", "Suspended"].map((f) => (
              <button
                key={f}
                className="px-4 py-2 rounded-lg text-xs font-medium border border-slate-700/30 text-slate-400 hover:bg-white/[0.03] hover:text-slate-200 transition-all"
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Academy Table */}
        <div className="glass-card-static overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-surface-tertiary">
                {[
                  "Academy",
                  "Email",
                  "Students",
                  "Coaches",
                  "Plan",
                  "Status",
                  "Actions",
                ].map((h) => (
                  <th
                    key={h}
                    className="text-left px-6 py-3 text-[0.7rem] font-semibold uppercase tracking-wider text-slate-500"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((a) => (
                <tr
                  key={a.id}
                  className="border-b border-slate-700/20 last:border-0 hover:bg-white/[0.02] transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary-500/20 to-gold-500/20 flex items-center justify-center text-sm">
                        🏫
                      </div>
                      <div>
                        <div className="text-sm font-medium">{a.name}</div>
                        <div className="text-[0.65rem] text-slate-500">
                          /{a.slug}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-400">
                    {a.email}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium">
                    {a.students}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-400">
                    {a.coaches}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex px-2.5 py-0.5 rounded-full text-[0.65rem] font-semibold border ${planColors[a.plan]}`}
                    >
                      {a.plan}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex px-2.5 py-0.5 rounded-full text-[0.65rem] font-semibold border ${statusColors[a.status]}`}
                    >
                      {a.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-1">
                      <button
                        className="w-8 h-8 rounded-md flex items-center justify-center text-slate-400 hover:bg-white/[0.05] hover:text-slate-200 transition-all text-sm"
                        title="Edit"
                      >
                        ✏️
                      </button>
                      <button
                        className="w-8 h-8 rounded-md flex items-center justify-center text-slate-400 hover:bg-white/[0.05] hover:text-slate-200 transition-all text-sm"
                        title="View"
                      >
                        👁️
                      </button>
                      <button
                        className="w-8 h-8 rounded-md flex items-center justify-center text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-all text-sm"
                        title="Suspend"
                      >
                        ⚠️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Academy Modal */}
      {showCreate && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[200] animate-fade-in"
          onClick={() => setShowCreate(false)}
        >
          <div
            className="bg-surface-secondary border border-slate-700/30 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-5 border-b border-slate-700/30 flex items-center justify-between">
              <h3 className="font-display text-lg font-bold">Create Academy</h3>
              <button
                onClick={() => setShowCreate(false)}
                className="w-8 h-8 rounded-md flex items-center justify-center text-slate-400 hover:bg-white/[0.05] transition-all"
              >
                ✕
              </button>
            </div>
            <div className="p-6 flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-400">
                  Academy Name
                </label>
                <input
                  className="px-4 py-3 bg-surface-tertiary border border-slate-700/30 rounded-lg text-sm text-slate-100 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all placeholder:text-slate-600"
                  placeholder="Grand Chess Academy"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-400">
                  Admin Email
                </label>
                <input
                  className="px-4 py-3 bg-surface-tertiary border border-slate-700/30 rounded-lg text-sm text-slate-100 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all placeholder:text-slate-600"
                  type="email"
                  placeholder="admin@academy.com"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-400">
                  Subscription Plan
                </label>
                <select className="px-4 py-3 bg-surface-tertiary border border-slate-700/30 rounded-lg text-sm text-slate-100 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all appearance-none">
                  <option>Starter — $29/mo</option>
                  <option>Pro — $79/mo</option>
                  <option>Enterprise — $199/mo</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-400">
                  Description (Optional)
                </label>
                <textarea
                  className="px-4 py-3 bg-surface-tertiary border border-slate-700/30 rounded-lg text-sm text-slate-100 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all resize-y min-h-[80px] placeholder:text-slate-600"
                  placeholder="Brief description..."
                  rows={3}
                />
              </div>
            </div>
            <div className="px-6 py-4 border-t border-slate-700/30 flex justify-end gap-3">
              <button
                onClick={() => setShowCreate(false)}
                className="px-5 py-2.5 rounded-xl border border-slate-600/50 text-sm font-medium text-slate-300 hover:border-slate-500 transition-all"
              >
                Cancel
              </button>
              <button className="px-5 py-2.5 rounded-xl bg-gradient-to-br from-primary-600 to-primary-700 text-white text-sm font-semibold shadow-lg shadow-primary-500/30 transition-all">
                Create Academy
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
