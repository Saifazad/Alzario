import Image from "next/image";
import { Check } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import Counter from "@/components/ui/Counter";
import type { SiteSettings } from "@/lib/types";

export default function WhyChooseUs({ settings }: { settings: SiteSettings }) {
  const headline = settings.stats[1]; // Projects Delivered

  return (
    <section className="section bg-ink text-white overflow-hidden">
      <div className="container-x grid lg:grid-cols-2 gap-14 items-center">
        {/* Image */}
        <Reveal>
          <div className="relative">
            <div className="relative aspect-[4/5] sm:aspect-[5/5] rounded-xl2 overflow-hidden">
              <Image
                src={settings.about.image}
                alt="Alzario Infrastructure team on site"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            {/* floating stat */}
            <div className="absolute -bottom-6 -right-2 sm:right-6 bg-gold text-white rounded-xl p-6 shadow-2xl">
              <div className="font-display text-4xl font-semibold">
                <Counter value={headline?.value ?? 120} suffix={headline?.suffix ?? "+"} />
              </div>
              <div className="text-xs uppercase tracking-wider text-white/85 mt-1">
                {headline?.label ?? "Projects Delivered"}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Content */}
        <div>
          <Reveal>
            <p className="eyebrow text-gold-soft">Why Alzario</p>
            <h2 className="font-display text-3xl md:text-[2.6rem] leading-tight mt-4 text-white">
              Built on integrity, precision &amp; daily supervision
            </h2>
            <p className="mt-4 text-white/65 leading-relaxed">
              Every project is under the direct supervision of one of our
              principals. Our attention to the little details is unparalleled —
              and we take great pride in quality.
            </p>
          </Reveal>

          <div className="mt-9 grid sm:grid-cols-2 gap-x-8 gap-y-7">
            {settings.whyChooseUs.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08}>
                <div className="flex gap-4">
                  <span className="grid place-items-center w-9 h-9 rounded-full bg-gold/15 text-gold-soft shrink-0">
                    <Check size={17} />
                  </span>
                  <div>
                    <h3 className="font-semibold text-white">{item.title}</h3>
                    <p className="text-sm text-white/60 mt-1 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
