"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProjectCard from "./ProjectCard";
import type { Project } from "@/lib/types";

export default function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const categories = useMemo(() => {
    const set = new Set(projects.map((p) => p.category));
    return ["All", ...Array.from(set)];
  }, [projects]);

  const [cat, setCat] = useState("All");
  const [status, setStatus] = useState<"all" | "completed" | "ongoing">("all");

  const filtered = projects.filter(
    (p) =>
      (cat === "All" || p.category === cat) &&
      (status === "all" || p.status === status)
  );

  return (
    <section className="section">
      <div className="container-x">
        {/* Filters */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-10">
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                  cat === c
                    ? "bg-ink text-white border-ink"
                    : "bg-paper text-ink-soft border-line hover:border-ink"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            {(["all", "ongoing", "completed"] as const).map((s) => (
              <button
                key={s}
                onClick={() => setStatus(s)}
                className={`px-4 py-2 rounded-full text-sm font-medium capitalize transition-colors ${
                  status === s
                    ? "bg-gold text-white"
                    : "bg-paper-2 text-ink-muted hover:text-ink"
                }`}
              >
                {s === "all" ? "All status" : s}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="py-24 text-center text-ink-muted">
            No projects found for this filter.
          </div>
        ) : (
          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((p) => (
                <motion.div
                  key={p.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ProjectCard project={p} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        <p className="mt-10 text-sm text-ink-muted">
          Showing {filtered.length} of {projects.length} projects
        </p>
      </div>
    </section>
  );
}
