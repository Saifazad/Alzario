"use client";

import dynamic from "next/dynamic";
import { MapPin } from "lucide-react";
import type { Project } from "@/lib/types";

const SitesMap = dynamic(() => import("./SitesMap"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full grid place-items-center bg-paper-2 rounded-xl2 text-ink-muted">
      Loading map…
    </div>
  ),
});

export default function SitesMapSection({ projects }: { projects: Project[] }) {
  const sites = projects.filter(
    (p) => p.status === "ongoing" && p.lat != null && p.lng != null
  );
  if (sites.length === 0) return null;

  return (
    <section className="section bg-paper-2">
      <div className="container-x">
        <div className="grid lg:grid-cols-3 gap-10 items-stretch">
          <div className="lg:col-span-1 flex flex-col justify-center">
            <p className="eyebrow">Live Sites</p>
            <h2 className="font-display text-3xl md:text-[2.4rem] leading-tight mt-4 text-ink">
              Active construction sites
            </h2>
            <p className="mt-4 text-ink-muted leading-relaxed">
              We currently have {sites.length} active site
              {sites.length > 1 ? "s" : ""} across Delhi NCR. Explore where our
              teams are building right now.
            </p>
            <ul className="mt-6 space-y-3">
              {sites.slice(0, 5).map((s) => (
                <li key={s.id} className="flex items-start gap-3 text-sm">
                  <MapPin size={16} className="text-gold shrink-0 mt-0.5" />
                  <span className="text-ink-soft">
                    <span className="font-medium">{s.title}</span> — {s.location}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-2 h-[26rem] lg:h-auto min-h-[26rem]">
            <SitesMap projects={projects} />
          </div>
        </div>
      </div>
    </section>
  );
}
