import SectionHeading from "./SectionHeading";
import Reveal from "@/components/ui/Reveal";
import type { SiteSettings } from "@/lib/types";

export default function ProcessSection({ settings }: { settings: SiteSettings }) {
  return (
    <section className="section bg-paper-2">
      <div className="container-x">
        <SectionHeading
          eyebrow="How We Work"
          title="A clear, transparent process"
          intro="From the first consultation to final handover — you stay informed at every step."
          align="center"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mt-14">
          {settings.process.map((p, i) => (
            <Reveal key={p.step} delay={i * 0.08}>
              <div className="relative h-full p-7 rounded-xl2 bg-paper border border-line">
                <span className="font-display text-5xl text-paper-3 font-semibold">
                  {p.step}
                </span>
                <h3 className="font-display text-xl mt-3 text-ink">{p.title}</h3>
                <p className="text-sm text-ink-muted mt-2 leading-relaxed">
                  {p.text}
                </p>
                <span className="absolute top-7 right-7 w-8 h-1 bg-gold rounded-full" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
