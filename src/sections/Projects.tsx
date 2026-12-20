import Container from "@/components/Container";
import ButtonLink from "@/components/ButtonLink";
import SectionTitle from "@/components/SectionTitle";
import { projects } from "@/data/projects";

const FEATURED_COUNT = 6;

export default function Projects() {
  return (
    <section id="projects" className="bg-white/60 py-24">
      <Container>
        <SectionTitle
          emoji="🎀"
          title="Featured Projects"
          subtitle="A selection of academic and team projects around cloud, DevOps and software engineering."
        />

        <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, FEATURED_COUNT).map((project) => (
            <li key={project.id}>
              <article className="sticker-card flex h-full flex-col p-8">
                <div className="flex items-center justify-between gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blush-100 text-2xl"
                  >
                    {project.emoji}
                  </span>
                  <span className="chip">{project.year}</span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold text-plum-900">
                  {project.title}
                </h3>

                <p className="mt-4 flex-1 leading-7 text-plum-700">
                  {project.description}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <li key={tech} className="chip">
                      {tech}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ul>

        <div className="mt-12">
          <ButtonLink href="/projects" variant="secondary">
            <span aria-hidden="true">✨</span> See all projects
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
