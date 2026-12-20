import Container from "@/components/Container";
import ProjectCard from "@/components/ProjectCard";
import SectionTitle from "@/components/SectionTitle";
import { getProjects } from "@/lib/content";

// Re-read the database at most once a minute (Incremental Static Regeneration).
export const revalidate = 60;

export default async function ProjectsPage() {
  const { data: projects } = await getProjects();

  return (
    <main className="min-h-screen pt-36 pb-24 sm:pt-32">
      <Container>
        <SectionTitle
          emoji="🎀"
          title="Featured Projects"
          subtitle="A selection of academic and team projects covering cloud, DevOps, automation, software architecture and distributed systems."
        />

        <div className="space-y-10">
          {projects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </Container>
    </main>
  );
}
