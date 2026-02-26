"use client";

import { useSession } from "next-auth/react";
import Sidebar from "@/components/dashboard/Sidebar";
import React, { use, useEffect, useState } from "react";
import { DashboardProvider } from "@/lib/context/DashboardContext";

export default function AcademyLayout(props: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const params = use(props.params);
  const { data: session } = useSession();
  const [academyName, setAcademyName] = useState("");

  useEffect(() => {
    async function fetchAcademy() {
      try {
        const res = await fetch(`/api/academies?slug=${params.slug}`);
        if (res.ok) {
          const data = await res.json();
          const academy = Array.isArray(data)
            ? data.find((a: any) => a.slug === params.slug)
            : data;
          setAcademyName(academy?.name || "");
        }
      } catch (e) {
        console.error(e);
      }
    }
    fetchAcademy();
  }, [params.slug]);

  if (!session) return null;

  return (
    <DashboardProvider>
      <div className="min-h-screen bg-surface-primary text-slate-100 flex overflow-x-hidden relative">
        {/* Background Pattern */}
        <div className="fixed inset-0 hero-grid-bg opacity-[0.03] pointer-events-none" />
        <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-primary-600/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />

        <Sidebar
          role={session.user.role as any}
          userName={session.user.name as string}
          academyName={academyName}
          academySlug={params.slug}
        />
        <main className="flex-1 w-full lg:pl-[312px] min-h-screen transition-all duration-500 overflow-x-hidden relative z-10">
          <div className="max-w-[1600px] mx-auto">{props.children}</div>
        </main>
      </div>
    </DashboardProvider>
  );
}
