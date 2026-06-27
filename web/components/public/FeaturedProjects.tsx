import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";
import Reveal from "@/components/ui/Reveal";
import type { Project } from "@/lib/types";

export default function FeaturedProjects({ projects }: { projects: Project[] }) {
  const featured = projects.filter((p) => p.featured);
  const list = (featured.length >= 3 ? featured : projects).slice(0, 6);

  if (list.length === 0) return null;

  return (
    <section className="section">
      <div className="container-x">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading
            eyebrow="Selected Work"
            title="Projects built to last"
            intro="A glimpse of the structures and spaces we have delivered across Delhi NCR."
          />
          <Reveal delay={0.1}>
            <Link href="/projects" className="btn btn-outline text-ink shrink-0">
              View Portfolio <ArrowUpRight size={16} />
            </Link>
          </Reveal>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-12">
          {list.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.06}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
