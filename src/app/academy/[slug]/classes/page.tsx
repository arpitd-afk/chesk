"use client";

import Topbar from "@/components/dashboard/Topbar";
import { useState, useEffect } from "react";

export default function ClassesPage() {
  const [classes, setClasses] = useState<any[]>([]);
  const [coaches, setCoaches] = useState<any[]>([]);
  const [showCreate, setShowCreate] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Form state
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    coachId: "",
    startTime: "",
    endTime: "",
    maxStudents: 20,
  });

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const [classesRes, coachesRes] = await Promise.all([
        fetch("/api/classes"),
        fetch("/api/users?role=COACH"),
      ]);

      if (classesRes.ok) setClasses(await classesRes.json());
      if (coachesRes.ok) setCoaches(await coachesRes.json());
    } catch (error) {
      console.error("Failed to fetch classes/coaches:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreateClass = async () => {
    try {
      const res = await fetch("/api/classes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setShowCreate(false);
        fetchData();
        setFormData({
          title: "",
          description: "",
          coachId: "",
          startTime: "",
          endTime: "",
          maxStudents: 20,
        });
      } else {
        const err = await res.json();
        alert(err.error || "Failed to create class");
      }
    } catch (error) {
      console.error("Error creating class:", error);
    }
  };

  const statusColors: Record<string, string> = {
    SCHEDULED: "bg-blue-500/15 text-blue-400 border-blue-500/20",
    IN_PROGRESS: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
    COMPLETED: "bg-slate-500/15 text-slate-400 border-slate-500/20",
    CANCELLED: "bg-red-500/15 text-red-400 border-red-500/20",
  };

  return (
    <>
      <Topbar title="Classes" subtitle="Schedule and manage chess classes">
        <button
          onClick={() => setShowCreate(true)}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-br from-primary-600 to-primary-700 text-white text-sm font-semibold shadow-lg shadow-primary-500/30 hover:shadow-primary-500/50 transition-all"
        >
          + Schedule Class
        </button>
      </Topbar>

      <div className="p-6 lg:p-10 space-y-10 max-w-[1600px] mx-auto">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              label: "Total Sessions",
              val: classes.length,
              icon: "📅",
              color: "text-primary-400",
            },
            {
              label: "In Progress",
              val: classes.filter((c) => c.status === "IN_PROGRESS").length,
              icon: "🟢",
              color: "text-emerald-400",
            },
            {
              label: "Scheduled",
              val: classes.filter((c) => c.status === "SCHEDULED").length,
              icon: "📋",
              color: "text-gold-400",
            },
            {
              label: "Attendance",
              val: classes.reduce((s, c) => s + (c._count?.students || 0), 0),
              icon: "👥",
              color: "text-purple-400",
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

        {/* Class Catalog */}
        <div className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <div>
              <h2 className="font-display text-xl font-black text-white tracking-tight">
                Academic Catalog
              </h2>
              <p className="text-[0.6rem] font-bold text-slate-500 uppercase tracking-widest mt-1">
                Live and upcoming pedagogical sessions
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {classes.map((cls) => (
              <div
                key={cls.id}
                className="glass-card group p-6 overflow-hidden transition-all duration-500 hover:-translate-y-1"
              >
                {/* Status Badge */}
                <div className="flex items-start justify-between mb-5">
                  <div
                    className={`px-3 py-1 rounded-xl text-[0.6rem] font-black uppercase tracking-widest border ${statusColors[cls.status]}`}
                  >
                    {cls.status.replace("_", " ")}
                  </div>
                  <div className="flex -space-x-1.5 opacity-60 group-hover:opacity-100 transition-opacity">
                    {[1, 2].map((i) => (
                      <div
                        key={i}
                        className="w-5 h-5 rounded-full border border-surface-card bg-slate-800 text-[0.45rem] flex items-center justify-center font-bold"
                      >
                        U
                      </div>
                    ))}
                  </div>
                </div>

                <h3 className="font-display text-[1.1rem] font-black text-white leading-tight mb-4 min-h-[2.2rem] line-clamp-2 group-hover:text-primary-400 transition-colors">
                  {cls.title}
                </h3>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/[0.03] border border-white/5 flex items-center justify-center text-xs">
                      🎓
                    </div>
                    <div>
                      <div className="text-[0.55rem] font-black text-slate-600 uppercase tracking-widest leading-none mb-1">
                        Director
                      </div>
                      <div className="text-[0.75rem] font-bold text-slate-300">
                        {cls.coach?.name || "Senior Mentor"}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/[0.03] border border-white/5 flex items-center justify-center text-xs">
                      ⏰
                    </div>
                    <div>
                      <div className="text-[0.55rem] font-black text-slate-600 uppercase tracking-widest leading-none mb-1">
                        Schedule
                      </div>
                      <div className="text-[0.75rem] font-bold text-slate-300">
                        {new Date(cls.startTime).toLocaleDateString()} ·{" "}
                        {new Date(cls.startTime).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Enrollment Progress */}
                <div className="mb-6 space-y-2">
                  <div className="flex justify-between items-end">
                    <div className="text-[0.6rem] font-black text-slate-500 uppercase tracking-widest">
                      Enrolled {cls._count?.students || 0}/{cls.maxStudents}
                    </div>
                    <div className="text-[0.65rem] font-black text-primary-400">
                      {Math.round(
                        ((cls._count?.students || 0) / cls.maxStudents) * 100,
                      )}
                      %
                    </div>
                  </div>
                  <div className="h-1.5 w-full bg-white/[0.03] border border-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary-500 to-gold-400 rounded-full transition-all duration-1000"
                      style={{
                        width: `${((cls._count?.students || 0) / cls.maxStudents) * 100}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 py-3 rounded-2xl bg-white/[0.03] border border-white/5 text-[0.65rem] font-black text-slate-400 uppercase tracking-widest hover:bg-white/10 hover:text-white transition-all">
                    SYLLABUS
                  </button>
                  <button className="flex-1 py-3 rounded-2xl bg-primary-600/10 border border-primary-500/20 text-[0.65rem] font-black text-primary-400 uppercase tracking-widest hover:bg-primary-500 text-white transition-all shadow-lg shadow-primary-500/0 hover:shadow-primary-500/20">
                    ENTER
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Create Class Modal */}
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
              <h3 className="font-display text-lg font-bold">
                Schedule New Class
              </h3>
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
                  Class Title
                </label>
                <input
                  className="px-4 py-3 bg-surface-tertiary border border-slate-700/30 rounded-lg text-sm text-slate-100 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all placeholder:text-slate-600"
                  placeholder="Opening Theory — Sicilian Defense"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-400">
                    Coach
                  </label>
                  <select
                    className="px-4 py-3 bg-surface-tertiary border border-slate-700/30 rounded-lg text-sm text-slate-100 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all appearance-none"
                    value={formData.coachId}
                    onChange={(e) =>
                      setFormData({ ...formData, coachId: e.target.value })
                    }
                  >
                    <option value="">Select Coach</option>
                    {coaches.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-400">
                    Max Students
                  </label>
                  <input
                    className="px-4 py-3 bg-surface-tertiary border border-slate-700/30 rounded-lg text-sm text-slate-100 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all placeholder:text-slate-600"
                    type="number"
                    placeholder="15"
                    value={formData.maxStudents}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        maxStudents: parseInt(e.target.value),
                      })
                    }
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-400">
                    Start Time
                  </label>
                  <input
                    className="px-4 py-3 bg-surface-tertiary border border-slate-700/30 rounded-lg text-sm text-slate-100 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
                    type="datetime-local"
                    value={formData.startTime}
                    onChange={(e) =>
                      setFormData({ ...formData, startTime: e.target.value })
                    }
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-400">
                    End Time
                  </label>
                  <input
                    className="px-4 py-3 bg-surface-tertiary border border-slate-700/30 rounded-lg text-sm text-slate-100 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
                    type="datetime-local"
                    value={formData.endTime}
                    onChange={(e) =>
                      setFormData({ ...formData, endTime: e.target.value })
                    }
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-400">
                  Description
                </label>
                <textarea
                  className="px-4 py-3 bg-surface-tertiary border border-slate-700/30 rounded-lg text-sm text-slate-100 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all resize-y min-h-[80px] placeholder:text-slate-600"
                  placeholder="Class description..."
                  rows={3}
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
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
              <button
                onClick={handleCreateClass}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-br from-primary-600 to-primary-700 text-white text-sm font-semibold shadow-lg shadow-primary-500/30 transition-all"
              >
                Schedule Class
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
