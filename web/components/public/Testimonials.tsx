"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import type { Testimonial } from "@/lib/types";

export default function Testimonials({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  if (!items || items.length === 0) return null;

  const t = items[index];
  const go = (dir: number) =>
    setIndex((i) => (i + dir + items.length) % items.length);

  return (
    <section className="section bg-paper">
      <div className="container-x">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left label */}
          <div className="lg:col-span-4">
            <p className="eyebrow">Client Voices</p>
            <h2 className="font-display text-3xl md:text-[2.6rem] leading-tight mt-4 text-ink">
              Trusted by clients across Delhi NCR
            </h2>
            <div className="flex items-center gap-3 mt-7">
              <button
                onClick={() => go(-1)}
                aria-label="Previous"
                className="grid place-items-center w-11 h-11 rounded-full border border-line hover:bg-ink hover:text-white transition-colors"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => go(1)}
                aria-label="Next"
                className="grid place-items-center w-11 h-11 rounded-full border border-line hover:bg-ink hover:text-white transition-colors"
              >
                <ChevronRight size={18} />
              </button>
              <span className="ml-2 text-sm text-ink-muted tabular-nums">
                {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
            </div>
          </div>

          {/* Card */}
          <div className="lg:col-span-8">
            <div className="relative bg-paper-2 rounded-xl2 p-8 md:p-12 border border-line min-h-[18rem] flex flex-col justify-center">
              <Quote className="text-gold/30 absolute top-8 right-8" size={56} />
              <AnimatePresence mode="wait">
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="flex gap-1 mb-5">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} size={18} className="fill-gold text-gold" />
                    ))}
                  </div>
                  <p className="font-display text-xl md:text-2xl leading-relaxed text-ink-soft">
                    “{t.quote}”
                  </p>
                  <div className="mt-7 flex items-center gap-4">
                    <span className="grid place-items-center w-12 h-12 rounded-full bg-ink text-gold-soft font-display text-lg">
                      {t.name.charAt(0)}
                    </span>
                    <div>
                      <div className="font-semibold text-ink">{t.name}</div>
                      {t.role && (
                        <div className="text-sm text-ink-muted">{t.role}</div>
                      )}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
