import { projects } from "@/data/projects";
import SectionHeading from "@/app/components/ui/SectionHeading";
import ProjectCard from "@/app/components/ui/ProjectCard";

export default function FeaturedProjectsSection() {
  return (
    <section id="projects" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          title="Featured Projects"
          subtitle="A selection of things I've built."
        />

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
