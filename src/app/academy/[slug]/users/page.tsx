"use client";

import Topbar from "@/components/dashboard/Topbar";
import { useState, useEffect } from "react";

export default function UsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [showAdd, setShowAdd] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "STUDENT",
    password: "password123",
  });

  const fetchUsers = async () => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/users");
      if (res.ok) {
        const data = await res.json();
        setUsers(data);
      }
    } catch (error) {
      console.error("Failed to fetch users:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleAddUser = async () => {
    try {
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setShowAdd(false);
        fetchUsers();
        setFormData({
          name: "",
          email: "",
          role: "STUDENT",
          password: "password123",
        });
      } else {
        const err = await res.json();
        alert(err.error || "Failed to add user");
      }
    } catch (error) {
      console.error("Error adding user:", error);
    }
  };

  const filtered = users.filter((u) => {
    const matchSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === "All" || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  const roleColors: Record<string, string> = {
    COACH: "bg-gold-500/15 text-gold-400 border-gold-500/20",
    STUDENT: "bg-primary-500/15 text-primary-400 border-primary-500/20",
    PARENT: "bg-purple-500/15 text-purple-400 border-purple-500/20",
    ACADEMY_ADMIN: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
  };

  const [showBulk, setShowBulk] = useState(false);
  const [bulkData, setBulkData] = useState("");
  const [showLink, setShowLink] = useState(false);
  const [linkData, setLinkData] = useState({ parentId: "", studentId: "" });

  const handleBulkImport = async () => {
    try {
      const lines = bulkData.split("\n").filter((l) => l.trim());
      const usersToImport = lines.map((line) => {
        const [name, email] = line.split(",").map((s) => s.trim());
        return { name, email, role: "STUDENT" };
      });

      const res = await fetch("/api/users/bulk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ users: usersToImport }),
      });

      if (res.ok) {
        setShowBulk(false);
        setBulkData("");
        fetchUsers();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleLinkParent = async () => {
    try {
      const res = await fetch("/api/users/link", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(linkData),
      });
      if (res.ok) {
        setShowLink(false);
        fetchUsers();
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <>
      <Topbar
        title="User Management"
        subtitle="Manage coaches, students, and parents"
      >
        <div className="flex gap-2">
          <button
            onClick={() => setShowBulk(true)}
            className="hidden sm:block px-4 py-2.5 rounded-xl border border-slate-700/30 text-slate-300 text-sm font-semibold hover:bg-white/[0.03] transition-all"
          >
            Bulk Import
          </button>
          <button
            onClick={() => setShowAdd(true)}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-br from-primary-600 to-primary-700 text-white text-sm font-semibold shadow-lg shadow-primary-500/30 hover:shadow-primary-500/50 transition-all"
          >
            + Add User
          </button>
        </div>
      </Topbar>

      <div className="p-6 lg:p-10 space-y-10 max-w-[1600px] mx-auto">
        {/* Filters & Actions */}
        <div className="flex flex-col xl:flex-row items-center justify-between gap-6">
          <div className="relative w-full xl:max-w-md group">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary-500 transition-colors">
              🔍
            </span>
            <input
              className="w-full pl-12 pr-6 py-4 bg-white/[0.03] border border-white/10 rounded-2xl text-[0.85rem] text-slate-100 outline-none focus:border-primary-500/50 focus:bg-white/[0.05] transition-all placeholder:text-slate-600 placeholder:font-bold placeholder:uppercase placeholder:tracking-widest"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex flex-wrap items-center gap-2 w-full xl:w-auto">
            {["All", "COACH", "STUDENT", "PARENT"].map((r) => (
              <button
                key={r}
                onClick={() => setRoleFilter(r)}
                className={`px-5 py-2.5 rounded-xl text-[0.65rem] font-black uppercase tracking-widest border transition-all ${
                  roleFilter === r
                    ? "border-primary-500 bg-primary-500/10 text-primary-400 shadow-[0_0_20px_rgba(59,130,246,0.1)]"
                    : "border-white/5 text-slate-500 hover:text-slate-300 hover:bg-white/[0.03]"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              label: "Students",
              val: users.filter((u) => u.role === "STUDENT").length,
              icon: "👤",
              color: "text-primary-400",
            },
            {
              label: "Coaches",
              val: users.filter((u) => u.role === "COACH").length,
              icon: "🏆",
              color: "text-gold-400",
            },
            {
              label: "Parents",
              val: users.filter((u) => u.role === "PARENT").length,
              icon: "👪",
              color: "text-purple-400",
            },
            {
              label: "Active",
              val: users.filter((u) => u.isActive).length,
              icon: "✨",
              color: "text-emerald-400",
            },
          ].map((s) => (
            <div
              key={s.label}
              className="glass-card-static p-6 flex items-center gap-5"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-xl shadow-inner">
                {s.icon}
              </div>
              <div>
                <div className={`font-display text-2xl font-black ${s.color}`}>
                  {s.val}
                </div>
                <div className="text-[0.65rem] font-black text-slate-500 uppercase tracking-widest">
                  {s.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* User Table */}
        <div className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <div>
              <h2 className="font-display text-xl font-black text-white tracking-tight">
                Active Members
              </h2>
              <p className="text-[0.6rem] font-bold text-slate-500 uppercase tracking-widest mt-1">
                Found {filtered.length} matching users
              </p>
            </div>
          </div>

          <div className="glass-card-static overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px]">
                <thead>
                  <tr className="bg-white/[0.02] text-left">
                    {[
                      "User Details",
                      "Role",
                      "Current Rating",
                      "System Status",
                      "Registration",
                      "Actions",
                    ].map((h) => (
                      <th
                        key={h}
                        className="px-8 py-6 text-[0.65rem] font-black uppercase tracking-[0.2em] text-slate-500 border-b border-white/[0.03]"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.02]">
                  {filtered.map((u) => (
                    <tr
                      key={u.id}
                      className="group hover:bg-white/[0.02] transition-all duration-300"
                    >
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-4">
                          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-primary-600/20 to-primary-800/20 border border-primary-500/20 flex items-center justify-center text-primary-400 font-display font-black shadow-inner">
                            {u.name.charAt(0)}
                          </div>
                          <div>
                            <div className="text-[0.9rem] font-bold text-white group-hover:text-primary-400 transition-colors">
                              {u.name}
                            </div>
                            <div className="text-[0.7rem] font-medium text-slate-500">
                              {u.email}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <span
                          className={`inline-flex px-3 py-1 rounded-xl text-[0.6rem] font-black uppercase tracking-widest border ${roleColors[u.role]}`}
                        >
                          {u.role}
                        </span>
                      </td>
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-2">
                          <span className="text-[0.7rem] font-black text-slate-600">
                            ELO
                          </span>
                          <span className="font-display text-[1rem] font-black text-white">
                            {u.rating || "1200"}
                          </span>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-[0.6rem] font-black uppercase tracking-widest border ${
                            u.isActive
                              ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/10"
                              : "bg-slate-500/10 text-slate-400 border-slate-500/10"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${u.isActive ? "bg-emerald-400 animate-pulse" : "bg-slate-400"}`}
                          />
                          {u.isActive ? "Online" : "Away"}
                        </span>
                      </td>
                      <td className="px-8 py-5 text-[0.7rem] font-bold text-slate-500">
                        {u.createdAt
                          ? new Date(u.createdAt).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })
                          : "—"}
                      </td>
                      <td className="px-8 py-5">
                        <div className="flex gap-2">
                          {u.role === "STUDENT" && (
                            <button
                              onClick={() => {
                                setLinkData({ ...linkData, studentId: u.id });
                                setShowLink(true);
                              }}
                              className="w-9 h-9 rounded-xl flex items-center justify-center bg-white/[0.03] border border-white/5 text-slate-400 hover:bg-primary-500/10 hover:text-primary-400 hover:border-primary-500/20 transition-all"
                              title="Link Parent"
                            >
                              🔗
                            </button>
                          )}
                          <button className="w-9 h-9 rounded-xl flex items-center justify-center bg-white/[0.03] border border-white/5 text-slate-400 hover:bg-white/10 hover:text-white transition-all">
                            ✏️
                          </button>
                          <button className="w-9 h-9 rounded-xl flex items-center justify-center bg-white/[0.03] border border-white/5 text-slate-400 hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/20 transition-all">
                            🗑️
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Bulk Import Modal */}
      {showBulk && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[200] p-4"
          onClick={() => setShowBulk(false)}
        >
          <div
            className="bg-surface-secondary border border-slate-700/30 rounded-2xl w-full max-w-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-5 border-b border-slate-700/30 flex items-center justify-between">
              <h3 className="font-display text-lg font-bold">
                Bulk Import Students
              </h3>
              <button onClick={() => setShowBulk(false)}>✕</button>
            </div>
            <div className="p-6">
              <p className="text-xs text-slate-500 mb-4">
                Enter users in "Name, Email" format (one per line):
              </p>
              <textarea
                className="w-full h-48 px-4 py-3 bg-surface-tertiary border border-slate-700/30 rounded-lg text-sm text-slate-100 outline-none focus:border-primary-500 transition-all font-mono"
                placeholder="Alex Smith, alex@email.com\nMaria Thompson, maria@email.com"
                value={bulkData}
                onChange={(e) => setBulkData(e.target.value)}
              />
              <button
                onClick={handleBulkImport}
                className="w-full mt-4 py-3 bg-primary-600 rounded-xl font-bold text-sm shadow-lg shadow-primary-500/20"
              >
                Import Users
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Link Parent Modal */}
      {showLink && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[200] p-4"
          onClick={() => setShowLink(false)}
        >
          <div
            className="bg-surface-secondary border border-slate-700/30 rounded-2xl w-full max-w-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-5 border-b border-slate-700/30">
              <h3 className="font-display text-lg font-bold">Link Parent</h3>
            </div>
            <div className="p-6 flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-500 uppercase">
                  Select Parent Account
                </label>
                <select
                  className="w-full px-4 py-3 bg-surface-tertiary border border-slate-700/30 rounded-lg text-sm text-slate-100"
                  value={linkData.parentId}
                  onChange={(e) =>
                    setLinkData({ ...linkData, parentId: e.target.value })
                  }
                >
                  <option value="">Choose Parent...</option>
                  {users
                    .filter((u) => u.role === "PARENT")
                    .map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({p.email})
                      </option>
                    ))}
                </select>
              </div>
              <button
                onClick={handleLinkParent}
                className="w-full py-3 bg-primary-600 rounded-xl font-bold text-sm"
              >
                Confirm Link
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add User Modal */}
      {showAdd && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[200] animate-fade-in"
          onClick={() => setShowAdd(false)}
        >
          <div
            className="bg-surface-secondary border border-slate-700/30 rounded-2xl w-full max-w-lg animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-5 border-b border-slate-700/30 flex items-center justify-between">
              <h3 className="font-display text-lg font-bold">Add User</h3>
              <button
                onClick={() => setShowAdd(false)}
                className="w-8 h-8 rounded-md flex items-center justify-center text-slate-400 hover:bg-white/[0.05] transition-all"
              >
                ✕
              </button>
            </div>
            <div className="p-6 flex flex-col gap-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-400">
                    Full Name
                  </label>
                  <input
                    className="px-4 py-3 bg-surface-tertiary border border-slate-700/30 rounded-lg text-sm text-slate-100 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all placeholder:text-slate-600"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-400">
                    Role
                  </label>
                  <select
                    className="px-4 py-3 bg-surface-tertiary border border-slate-700/30 rounded-lg text-sm text-slate-100 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all appearance-none"
                    value={formData.role}
                    onChange={(e) =>
                      setFormData({ ...formData, role: e.target.value })
                    }
                  >
                    <option value="STUDENT">Student</option>
                    <option value="COACH">Coach</option>
                    <option value="PARENT">Parent</option>
                  </select>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-400">
                  Email
                </label>
                <input
                  className="px-4 py-3 bg-surface-tertiary border border-slate-700/30 rounded-lg text-sm text-slate-100 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all placeholder:text-slate-600"
                  type="email"
                  placeholder="user@email.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-400">
                  Temporary Password
                </label>
                <input
                  className="px-4 py-3 bg-surface-tertiary border border-slate-700/30 rounded-lg text-sm text-slate-100 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all placeholder:text-slate-600"
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                />
              </div>
            </div>
            <div className="px-6 py-4 border-t border-slate-700/30 flex justify-end gap-3">
              <button
                onClick={() => setShowAdd(false)}
                className="px-5 py-2.5 rounded-xl border border-slate-600/50 text-sm font-medium text-slate-300 hover:border-slate-500 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleAddUser}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-br from-primary-600 to-primary-700 text-white text-sm font-semibold shadow-lg shadow-primary-500/30 transition-all"
              >
                Add User
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
