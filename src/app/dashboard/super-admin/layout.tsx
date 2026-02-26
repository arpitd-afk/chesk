"use client";

import Sidebar from "@/components/dashboard/Sidebar";

export default function SuperAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-surface-primary">
      <Sidebar role="SUPER_ADMIN" userName="Super Admin" />
      <main className="ml-[280px]">{children}</main>
    </div>
  );
}
