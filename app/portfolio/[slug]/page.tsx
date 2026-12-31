import { notFound } from "next/navigation";
import { PROJECTS } from "@/lib/projects";
import ProjectStory from "@/components/ProjectStory";

export function generateStaticParams() {
  return PROJECTS.map(project => ({ slug: String(project.id) }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = PROJECTS.find(item => String(item.id) === slug);
  if (!project) notFound();
  return <ProjectStory project={project} />;
}
