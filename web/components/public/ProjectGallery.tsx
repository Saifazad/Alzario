"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export default function ProjectGallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [open, setOpen] = useState<number | null>(null);
  if (!images || images.length === 0) return null;

  const close = () => setOpen(null);
  const move = (dir: number) =>
    setOpen((i) => (i === null ? null : (i + dir + images.length) % images.length));

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        {images.map((src, i) => (
          <button
            key={i}
            onClick={() => setOpen(i)}
            className={`img-zoom relative rounded-xl2 overflow-hidden ${
              i === 0 ? "sm:col-span-2 aspect-[16/9]" : "aspect-[4/3]"
            }`}
          >
            <Image
              src={src}
              alt={`${title} photo ${i + 1}`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </button>
        ))}
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-ink/95 grid place-items-center p-4"
            onClick={close}
          >
            <button
              onClick={close}
              className="absolute top-5 right-5 text-white/80 hover:text-white"
              aria-label="Close"
            >
              <X size={30} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); move(-1); }}
              className="absolute left-4 md:left-8 text-white/70 hover:text-white"
              aria-label="Previous"
            >
              <ChevronLeft size={40} />
            </button>
            <div
              className="relative w-full max-w-5xl aspect-[16/10]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={images[open]}
                alt={`${title} enlarged`}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); move(1); }}
              className="absolute right-4 md:right-8 text-white/70 hover:text-white"
              aria-label="Next"
            >
              <ChevronRight size={40} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
