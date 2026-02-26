"use client";

import { useState, useEffect } from "react";
import Topbar from "@/components/dashboard/Topbar";

export default function SubscriptionsPage() {
  const [subscriptions, setSubscriptions] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchSubscriptions();
  }, []);

  const fetchSubscriptions = async () => {
    try {
      const res = await fetch("/api/subscriptions");
      if (res.ok) setSubscriptions(await res.json());
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const updateSubscription = async (academyId: string, data: any) => {
    try {
      const res = await fetch("/api/subscriptions", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ academyId, ...data }),
      });
      if (res.ok) fetchSubscriptions();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <>
      <Topbar
        title="Subscription Management"
        subtitle="Manage academy plans, pricing, and active statuses"
      />

      <div className="p-8">
        <div className="glass-card-static overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/[0.02] border-b border-white/5">
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-500">
                  Academy
                </th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-500">
                  Plan
                </th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-500">
                  Status
                </th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-500">
                  Monthly Price
                </th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-500 text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {isLoading ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-12 text-center text-slate-500 italic"
                  >
                    Loading subscriptions...
                  </td>
                </tr>
              ) : subscriptions.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-12 text-center text-slate-500 italic"
                  >
                    No subscriptions found
                  </td>
                </tr>
              ) : (
                subscriptions.map((sub) => (
                  <tr
                    key={sub.id}
                    className="hover:bg-white/[0.01] transition-all group"
                  >
                    <td className="px-6 py-4">
                      <div className="font-bold text-sm text-slate-200">
                        {sub.academy?.name}
                      </div>
                      <div className="text-[0.65rem] text-slate-500">
                        ID: {sub.academyId}
                      </div>
                    </td>
                    <td className="px-6 py-4 font-mono text-xs font-bold text-primary-400">
                      {sub.plan}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[0.6rem] font-bold border ${
                          sub.status === "ACTIVE"
                            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                            : "bg-gold-500/10 text-gold-400 border-gold-500/20"
                        }`}
                      >
                        {sub.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-display font-medium text-slate-300">
                      ${sub.price}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <select
                        className="bg-surface-tertiary border border-slate-700/30 rounded px-2 py-1 text-[0.7rem] outline-none focus:border-primary-500 cursor-pointer"
                        onChange={(e) =>
                          updateSubscription(sub.academyId, {
                            plan: e.target.value,
                          })
                        }
                        value={sub.plan}
                      >
                        <option value="STARTER">Starter</option>
                        <option value="PRO">Pro</option>
                        <option value="ENTERPRISE">Enterprise</option>
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
