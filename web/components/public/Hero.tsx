"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import type { SiteSettings } from "@/lib/types";

export default function Hero({ settings }: { settings: SiteSettings }) {
  const { hero, stats } = settings;

  return (
    <section className="relative min-h-[100svh] flex items-end overflow-hidden bg-ink">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src={hero.image}
          alt="Alzario Infrastructure construction site"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/25" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="container-x relative z-10 pb-16 pt-32 md:pb-24 w-full">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="eyebrow text-gold-soft mb-6"
        >
          {hero.eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-white text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-7xl max-w-4xl font-semibold"
        >
          {hero.headline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 text-white/75 text-lg max-w-2xl leading-relaxed"
        >
          {hero.subtext}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <Link href={hero.ctaLink} className="btn btn-gold text-base px-7 py-3.5">
            {hero.ctaText} <ArrowUpRight size={18} />
          </Link>
          <Link
            href={hero.secondaryCtaLink}
            className="btn btn-ghost-light text-base px-6 py-3.5"
          >
            <Play size={16} /> {hero.secondaryCtaText}
          </Link>
        </motion.div>

        {/* Inline stat ribbon */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-px max-w-3xl border-t border-white/15"
        >
          {stats.map((s) => (
            <div key={s.label} className="pt-5">
              <div className="font-display text-3xl md:text-4xl text-white font-semibold">
                {s.value}
                {s.suffix}
              </div>
              <div className="text-white/55 text-xs mt-1 tracking-wide uppercase">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-6 right-6 hidden md:flex flex-col items-center gap-2 text-white/50 z-10">
        <span className="text-[10px] tracking-[0.3em] uppercase rotate-90 origin-center translate-y-6">
          Scroll
        </span>
      </div>
    </section>
  );
}
