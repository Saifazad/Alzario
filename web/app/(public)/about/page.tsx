import type { Metadata } from "next";
import Image from "next/image";
import { Target, Eye, Award } from "lucide-react";
import PageHeader from "@/components/public/PageHeader";
import ProcessSection from "@/components/public/ProcessSection";
import CTASection from "@/components/public/CTASection";
import Counter from "@/components/ui/Counter";
import Reveal from "@/components/ui/Reveal";
import { getSettings, getTeam } from "@/lib/api";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Alzario Infrastructure is a construction management and interior decoration firm built on integrity, quality and daily supervision.",
};

export default async function AboutPage() {
  const [settings, team] = await Promise.all([getSettings(), getTeam()]);
  const { about, stats } = settings;

  return (
    <>
      <PageHeader
        eyebrow="Who We Are"
        title="A contractor obsessed with the little details"
        intro={settings.tagline}
        crumb="About"
        image="https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=2000&q=80"
      />

      {/* Story */}
      <section className="section">
        <div className="container-x grid lg:grid-cols-2 gap-14 items-center">
          <Reveal>
            <div className="relative aspect-[4/5] rounded-xl2 overflow-hidden">
              <Image
                src={about.image}
                alt="Alzario Infrastructure"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <div>
            <Reveal>
              <p className="eyebrow">{about.heading}</p>
              <h2 className="font-display text-3xl md:text-[2.6rem] leading-tight mt-4 text-ink">
                Reputation built on integrity &amp; quality
              </h2>
              <div className="rich mt-5">
                <p>{about.story}</p>
              </div>
            </Reveal>

            <div className="grid grid-cols-2 gap-6 mt-9">
              {stats.slice(0, 2).map((s) => (
                <Reveal key={s.label}>
                  <div className="border-l-2 border-gold pl-4">
                    <div className="font-display text-4xl text-ink font-semibold">
                      <Counter value={s.value} suffix={s.suffix} />
                    </div>
                    <div className="text-sm text-ink-muted mt-1">{s.label}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="section bg-ink text-white">
        <div className="container-x grid md:grid-cols-2 gap-6">
          {[
            { icon: Target, title: "Our Mission", text: about.mission },
            { icon: Eye, title: "Our Vision", text: about.vision },
          ].map((b, i) => (
            <Reveal key={b.title} delay={i * 0.1}>
              <div className="h-full p-9 rounded-xl2 bg-white/[0.04] border border-white/10">
                <span className="grid place-items-center w-14 h-14 rounded-xl bg-gold text-white mb-6">
                  <b.icon size={26} />
                </span>
                <h3 className="font-display text-2xl text-white mb-3">{b.title}</h3>
                <p className="text-white/65 leading-relaxed">{b.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Stats band */}
      <section className="py-16 bg-paper-2 border-y border-line">
        <div className="container-x grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-4xl md:text-5xl text-ink font-semibold">
                <Counter value={s.value} suffix={s.suffix} />
              </div>
              <div className="text-sm text-ink-muted mt-2">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      {team.length > 0 && (
        <section className="section">
          <div className="container-x">
            <Reveal>
              <div className="text-center max-w-2xl mx-auto mb-12">
                <p className="eyebrow justify-center">
                  <Award size={14} /> Our People
                </p>
                <h2 className="font-display text-3xl md:text-[2.6rem] mt-4 text-ink">
                  Experienced engineers &amp; supervisors
                </h2>
              </div>
            </Reveal>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-4xl mx-auto">
              {team.map((m, i) => (
                <Reveal key={m.id} delay={i * 0.07}>
                  <div className="text-center p-8 rounded-xl2 border border-line bg-paper card-hover">
                    <div className="grid place-items-center w-20 h-20 rounded-full bg-ink text-gold-soft font-display text-2xl mx-auto mb-5 overflow-hidden">
                      {m.photo ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={m.photo} alt={m.name} className="w-full h-full object-cover" />
                      ) : (
                        m.name.charAt(0)
                      )}
                    </div>
                    <h3 className="font-display text-xl text-ink">{m.name}</h3>
                    {m.role && <p className="text-sm text-gold-deep mt-1">{m.role}</p>}
                    {m.bio && <p className="text-sm text-ink-muted mt-3">{m.bio}</p>}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <ProcessSection settings={settings} />
      <CTASection settings={settings} />
    </>
  );
}
