import type { Metadata } from "next";
import PageHeader from "@/components/public/PageHeader";
import ServiceCard from "@/components/public/ServiceCard";
import Reveal from "@/components/ui/Reveal";
import CTASection from "@/components/public/CTASection";
import { getServices, getSettings } from "@/lib/api";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Construction, interior decoration and contract services by Alzario Infrastructure — from civil structure to turnkey interiors.",
};

const GROUP_ORDER = ["Construction", "Interior", "Contract"];
const GROUP_INTRO: Record<string, string> = {
  Construction: "Ground-up civil construction across every category of building.",
  Interior: "Turnkey interior design, decoration and premium finishing.",
  Contract: "Architecture, turnkey, collaboration and maintenance contracts.",
};

export default async function ServicesPage() {
  const [services, settings] = await Promise.all([getServices(), getSettings()]);

  const groups = GROUP_ORDER.filter((g) => services.some((s) => s.group === g));
  const ungrouped = [...new Set(services.map((s) => s.group))].filter(
    (g) => !GROUP_ORDER.includes(g)
  );

  return (
    <>
      <PageHeader
        eyebrow="What We Do"
        title="Construction & interior services"
        intro="A full-spectrum contractor — civil structure, interiors and turnkey delivery, all under one accountable team."
        crumb="Services"
        image="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=2000&q=80"
      />

      <section className="section">
        <div className="container-x space-y-20">
          {[...groups, ...ungrouped].map((group) => {
            const list = services.filter((s) => s.group === group);
            return (
              <div key={group}>
                <Reveal>
                  <div className="flex items-end justify-between gap-4 mb-9 pb-4 border-b border-line">
                    <div>
                      <p className="eyebrow">{group}</p>
                      <h2 className="font-display text-3xl text-ink mt-3">
                        {GROUP_INTRO[group] || `${group} services`}
                      </h2>
                    </div>
                    <span className="hidden sm:block text-5xl font-display text-paper-3">
                      {String(list.length).padStart(2, "0")}
                    </span>
                  </div>
                </Reveal>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {list.map((s, i) => (
                    <Reveal key={s.id} delay={i * 0.05}>
                      <ServiceCard service={s} />
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}

          {services.length === 0 && (
            <p className="text-center text-ink-muted py-20">
              Services will appear here once added in the admin dashboard.
            </p>
          )}
        </div>
      </section>

      <CTASection settings={settings} />
    </>
  );
}
