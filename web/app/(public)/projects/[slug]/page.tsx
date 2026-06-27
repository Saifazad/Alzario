import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Ruler, Layers, CheckCircle2, ArrowLeft, ArrowUpRight } from "lucide-react";
import ProjectGallery from "@/components/public/ProjectGallery";
import ProjectCard from "@/components/public/ProjectCard";
import { getProject, getProjects } from "@/lib/api";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.summary || project.description || undefined,
  };
}

export default async function ProjectDetailPage({ params }: Params) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  const all = await getProjects();
  const related = all
    .filter((p) => p.id !== project.id && p.category === project.category)
    .slice(0, 3);

  const facts = [
    { icon: Layers, label: "Category", value: project.category },
    { icon: MapPin, label: "Location", value: project.location || "Delhi NCR" },
    {
      icon: Ruler,
      label: "Project Size",
      value: project.sizeSqft ? `${project.sizeSqft.toLocaleString()} sq.ft.` : "—",
    },
    {
      icon: CheckCircle2,
      label: "Status",
      value: project.status === "completed" ? "Completed" : "Ongoing",
    },
  ];

  return (
    <>
      {/* Header */}
      <section className="relative pt-36 pb-14 md:pt-44 md:pb-16 bg-ink overflow-hidden">
        {project.coverImage && (
          <div
            className="absolute inset-0 opacity-30 bg-cover bg-center"
            style={{ backgroundImage: `url(${project.coverImage})` }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/85 to-ink/60" />
        <div className="container-x relative z-10">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-white/70 hover:text-gold-soft text-sm mb-6 transition-colors"
          >
            <ArrowLeft size={16} /> All Projects
          </Link>
          <span
            className={`inline-block text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-4 ${
              project.status === "completed" ? "bg-white text-ink" : "bg-gold text-white"
            }`}
          >
            {project.status === "completed" ? "Completed" : "Ongoing"}
          </span>
          <h1 className="font-display text-4xl md:text-6xl text-white font-semibold leading-tight max-w-3xl">
            {project.title}
          </h1>
          {project.summary && (
            <p className="mt-5 text-white/70 text-lg max-w-2xl">{project.summary}</p>
          )}
        </div>
      </section>

      {/* Body */}
      <section className="section">
        <div className="container-x grid lg:grid-cols-3 gap-12">
          {/* Main */}
          <div className="lg:col-span-2">
            <ProjectGallery images={project.gallery} title={project.title} />

            {project.description && (
              <div className="rich mt-10 max-w-2xl">
                <h2 className="font-display text-2xl text-ink mb-4">
                  About this project
                </h2>
                <p>{project.description}</p>
              </div>
            )}
          </div>

          {/* Sidebar facts */}
          <aside className="lg:col-span-1">
            <div className="sticky top-28 rounded-xl2 border border-line p-7 bg-paper-2">
              <h3 className="font-display text-xl text-ink mb-5">Project details</h3>
              <ul className="space-y-5">
                {facts.map((f) => (
                  <li key={f.label} className="flex gap-3">
                    <span className="grid place-items-center w-10 h-10 rounded-lg bg-paper text-gold-deep border border-line shrink-0">
                      <f.icon size={18} />
                    </span>
                    <div>
                      <div className="text-xs uppercase tracking-wider text-ink-muted">
                        {f.label}
                      </div>
                      <div className="font-semibold text-ink">{f.value}</div>
                    </div>
                  </li>
                ))}
              </ul>
              <Link href="/contact" className="btn btn-gold w-full mt-7">
                Start a similar project <ArrowUpRight size={16} />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="section bg-paper-2">
          <div className="container-x">
            <h2 className="font-display text-3xl text-ink mb-10">Related projects</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
