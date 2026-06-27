"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Inbox,
  Building2,
  HardHat,
  CheckCircle2,
  Star,
  ArrowUpRight,
} from "lucide-react";
import { adminApi } from "@/lib/adminApi";
import { Badge } from "@/components/admin/ui";
import type { Lead } from "@/lib/types";

type Overview = {
  stats: {
    newLeads: number;
    totalLeads: number;
    totalProjects: number;
    ongoing: number;
    completed: number;
    testimonials: number;
  };
  recentLeads: Lead[];
};

export default function OverviewPage() {
  const [data, setData] = useState<Overview | null>(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    adminApi
      .get<Overview>("/overview")
      .then(setData)
      .catch((e) => setErr(e.message));
  }, []);

  const cards = data
    ? [
        { label: "New Leads", value: data.stats.newLeads, icon: Inbox, tone: "gold", href: "/admin/leads" },
        { label: "Total Projects", value: data.stats.totalProjects, icon: Building2, tone: "blue", href: "/admin/projects" },
        { label: "Ongoing Sites", value: data.stats.ongoing, icon: HardHat, tone: "gold", href: "/admin/projects" },
        { label: "Completed", value: data.stats.completed, icon: CheckCircle2, tone: "green", href: "/admin/projects" },
      ]
    : [];

  return (
    <div>
      <h1 className="font-display text-3xl text-ink mb-1">Dashboard</h1>
      <p className="text-ink-muted mb-8">Overview of your website activity.</p>

      {err && <p className="text-red-600 mb-4">{err}</p>}

      {/* Stat cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {(data ? cards : Array.from({ length: 4 })).map((c: any, i) => (
          <Link
            key={i}
            href={c?.href || "#"}
            className="rounded-xl2 bg-white border border-line p-5 hover:border-gold transition-colors group"
          >
            {c ? (
              <>
                <div className="flex items-center justify-between">
                  <span className="grid place-items-center w-11 h-11 rounded-xl bg-paper-2 text-gold-deep">
                    <c.icon size={20} />
                  </span>
                  <ArrowUpRight size={18} className="text-ink-muted group-hover:text-gold-deep" />
                </div>
                <div className="font-display text-3xl text-ink mt-4">{c.value}</div>
                <div className="text-sm text-ink-muted">{c.label}</div>
              </>
            ) : (
              <div className="h-24 animate-pulse" />
            )}
          </Link>
        ))}
      </div>

      {/* Recent leads */}
      <div className="mt-8 rounded-xl2 bg-white border border-line overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-line">
          <h2 className="font-display text-xl text-ink">Recent Leads</h2>
          <Link href="/admin/leads" className="text-sm text-gold-deep font-medium hover:underline">
            View all
          </Link>
        </div>
        {data && data.recentLeads.length === 0 && (
          <p className="px-6 py-10 text-center text-ink-muted">No leads yet.</p>
        )}
        <div className="divide-y divide-line">
          {data?.recentLeads.map((lead) => (
            <div key={lead.id} className="px-6 py-4 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="font-medium text-ink truncate">{lead.name}</div>
                <div className="text-sm text-ink-muted truncate">
                  {lead.phone} {lead.serviceInterest ? `· ${lead.serviceInterest}` : ""}
                </div>
              </div>
              <Badge tone={lead.status === "new" ? "gold" : "gray"}>{lead.status}</Badge>
            </div>
          ))}
        </div>
      </div>

      {/* Quick links */}
      <div className="mt-8 grid sm:grid-cols-3 gap-4">
        {[
          { label: "Add a Project", href: "/admin/projects", icon: Building2 },
          { label: "Add Testimonial", href: "/admin/testimonials", icon: Star },
          { label: "Edit Site Content", href: "/admin/settings", icon: ArrowUpRight },
        ].map((q) => (
          <Link
            key={q.label}
            href={q.href}
            className="flex items-center gap-3 rounded-xl2 bg-ink text-white p-5 hover:bg-gold-deep transition-colors"
          >
            <q.icon size={20} className="text-gold-soft" />
            <span className="font-medium">{q.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
