import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Ruler } from "lucide-react";
import type { Project } from "@/lib/types";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block card-hover rounded-xl2 overflow-hidden bg-paper border border-line"
    >
      <div className="img-zoom relative aspect-[4/3]">
        {project.coverImage ? (
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-paper-3" />
        )}
        {/* status badge */}
        <span
          className={`absolute top-4 left-4 text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full ${
            project.status === "completed"
              ? "bg-white text-ink"
              : "bg-gold text-white"
          }`}
        >
          {project.status === "completed" ? "Completed" : "Ongoing"}
        </span>
        <span className="absolute top-4 right-4 grid place-items-center w-9 h-9 rounded-full bg-white/0 group-hover:bg-white text-white group-hover:text-ink transition-all duration-300">
          <ArrowUpRight size={18} />
        </span>
      </div>

      <div className="p-5">
        <span className="text-xs font-semibold uppercase tracking-wider text-gold-deep">
          {project.category}
        </span>
        <h3 className="font-display text-xl mt-1.5 text-ink group-hover:text-gold-deep transition-colors">
          {project.title}
        </h3>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 text-sm text-ink-muted">
          {project.location && (
            <span className="flex items-center gap-1.5">
              <MapPin size={14} className="text-gold" /> {project.location}
            </span>
          )}
          {project.sizeSqft && (
            <span className="flex items-center gap-1.5">
              <Ruler size={14} className="text-gold" />{" "}
              {project.sizeSqft.toLocaleString()} sq.ft.
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
