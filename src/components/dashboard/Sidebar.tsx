"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

interface SidebarProps {
  role: "SUPER_ADMIN" | "ACADEMY_ADMIN" | "COACH" | "STUDENT" | "PARENT";
  userName?: string;
  academyName?: string;
}

const menuItems = (academySlug?: string): Record<string, any[]> => ({
  SUPER_ADMIN: [
    {
      section: "Overview",
      items: [
        { icon: "📊", label: "Dashboard", href: "/dashboard/super-admin" },
      ],
    },
    {
      section: "Management",
      items: [
        {
          icon: "🏫",
          label: "Academies",
          href: "/dashboard/super-admin/academies",
        },
        {
          icon: "👥",
          label: "All Users",
          href: "/dashboard/super-admin/users",
        },
        {
          icon: "💳",
          label: "Subscriptions",
          href: "/dashboard/super-admin/subscriptions",
        },
      ],
    },
    {
      section: "Insights",
      items: [
        {
          icon: "📈",
          label: "Analytics",
          href: "/dashboard/super-admin/analytics",
        },
        {
          icon: "📋",
          label: "Activity Logs",
          href: "/dashboard/super-admin/logs",
        },
      ],
    },
  ],
  ACADEMY_ADMIN: [
    {
      section: "Overview",
      items: [
        { icon: "📊", label: "Dashboard", href: `/academy/${academySlug}` },
      ],
    },
    {
      section: "Management",
      items: [
        { icon: "👥", label: "Users", href: `/academy/${academySlug}/users` },
        {
          icon: "📅",
          label: "Classes",
          href: `/academy/${academySlug}/classes`,
        },
        {
          icon: "📝",
          label: "Assignments",
          href: `/academy/${academySlug}/assignments`,
        },
      ],
    },
    {
      section: "Activities",
      items: [
        { icon: "♟️", label: "Games", href: `/academy/${academySlug}/games` },
        {
          icon: "🏆",
          label: "Tournaments",
          href: `/academy/${academySlug}/tournaments`,
        },
        {
          icon: "📚",
          label: "Content",
          href: `/academy/${academySlug}/content`,
        },
      ],
    },
  ],
  COACH: [
    {
      section: "Overview",
      items: [
        {
          icon: "📊",
          label: "Dashboard",
          href: `/academy/${academySlug}/coach`,
        },
      ],
    },
    {
      section: "Teaching",
      items: [
        {
          icon: "📅",
          label: "My Classes",
          href: `/academy/${academySlug}/coach/classes`,
        },
        {
          icon: "📝",
          label: "Assignments",
          href: `/academy/${academySlug}/coach/assignments`,
        },
      ],
    },
  ],
  STUDENT: [
    {
      section: "Overview",
      items: [
        {
          icon: "📊",
          label: "Dashboard",
          href: `/academy/${academySlug}/student`,
        },
      ],
    },
    {
      section: "Learning",
      items: [
        {
          icon: "📅",
          label: "Classes",
          href: `/academy/${academySlug}/student/classes`,
        },
        {
          icon: "📝",
          label: "Assignments",
          href: `/academy/${academySlug}/student/assignments`,
        },
      ],
    },
  ],
  PARENT: [
    {
      section: "Overview",
      items: [
        {
          icon: "📊",
          label: "Dashboard",
          href: `/academy/${academySlug}/parent`,
        },
      ],
    },
  ],
});

interface SidebarProps {
  role: "SUPER_ADMIN" | "ACADEMY_ADMIN" | "COACH" | "STUDENT" | "PARENT";
  userName?: string;
  academyName?: string;
  academySlug?: string;
}

import { useDashboard } from "@/lib/context/DashboardContext";

// ... (keep menuItems same)

export default function Sidebar({
  role,
  userName,
  academyName,
  academySlug,
}: SidebarProps) {
  const pathname = usePathname();
  const { isSidebarOpen, closeSidebar } = useDashboard();
  const allMenuItems = menuItems(academySlug);
  const sections = allMenuItems[role] || allMenuItems.STUDENT;

  return (
    <>
      {/* Backdrop for mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[45] lg:hidden"
          onClick={closeSidebar}
        />
      )}

      <aside
        className={`fixed top-0 left-0 w-[280px] h-screen bg-surface-secondary border-r border-slate-700/30 flex flex-col z-50 transition-transform duration-300 ease-in-out lg:translate-x-0 ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Header */}
        <div className="px-6 py-5 flex items-center justify-between border-b border-slate-700/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-gold-400 flex items-center justify-center text-lg shrink-0">
              ♞
            </div>
            <div className="min-w-0">
              <div className="font-display font-bold text-sm truncate">
                ChessMaster
              </div>
              {academyName && (
                <div className="text-[0.65rem] text-slate-500 truncate">
                  {academyName}
                </div>
              )}
            </div>
          </div>
          <button
            onClick={closeSidebar}
            className="lg:hidden text-slate-500 hover:text-white transition-all text-xl"
          >
            ✕
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-4 py-4 overflow-y-auto">
          {sections.map((section: any) => (
            <div key={section.section} className="mb-6">
              <div className="text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-slate-500 px-3 mb-2">
                {section.section}
              </div>
              {section.items.map((item: any) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => closeSidebar()}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium mb-0.5 transition-all ${
                      isActive
                        ? "sidebar-active"
                        : "text-slate-400 hover:bg-white/[0.03] hover:text-slate-200"
                    }`}
                  >
                    <span className="text-base w-5 text-center">
                      {item.icon}
                    </span>
                    {item.label}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="px-4 py-4 border-t border-slate-700/30">
          <div className="flex items-center gap-3 px-3 py-2 mb-2">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-sm font-semibold shrink-0">
              {userName?.charAt(0)?.toUpperCase() || "U"}
            </div>
            <div className="min-w-0">
              <div className="text-sm font-medium truncate">
                {userName || "User"}
              </div>
              <div className="text-[0.65rem] text-slate-500 capitalize">
                {role.replace("_", " ").toLowerCase()}
              </div>
            </div>
          </div>
          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-all"
          >
            <span className="text-base w-5 text-center">🚪</span>
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}
