import type { Metadata } from "next";
import PageHeader from "@/components/public/PageHeader";
import ProjectsExplorer from "@/components/public/ProjectsExplorer";
import { getProjects } from "@/lib/api";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore Alzario Infrastructure's portfolio of residential, commercial and interior projects across Delhi NCR.",
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <>
      <PageHeader
        eyebrow="Our Portfolio"
        title="Projects built to last"
        intro="Filterable showcase of our completed and ongoing construction and interior projects."
        crumb="Projects"
        image="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=2000&q=80"
      />
      <ProjectsExplorer projects={projects} />
    </>
  );
}
