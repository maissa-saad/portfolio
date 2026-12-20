import Container from "@/components/Container";
import SectionTitle from "@/components/SectionTitle";
import { Flower } from "@/components/icons";
import { getExperiences } from "@/lib/content";

export default async function Timeline() {
  const { data: experiences } = await getExperiences();

  return (
    <section id="experience" className="relative overflow-hidden py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Flower className="absolute right-[9%] top-28 hidden h-10 w-10 -rotate-12 text-blush-300 sm:block" />
        <Flower className="absolute -left-10 bottom-20 h-28 w-28 rotate-6 text-blush-200" />
      </div>

      <Container>
        <SectionTitle
          emoji="💼"
          title="Experience & Education"
          subtitle="Where I work and study right now."
        />

        <ol className="relative ml-5 space-y-10 border-l-4 border-dotted border-blush-300">
          {experiences.map((item) => (
            <li key={item.id} className="relative pl-10">
              <span
                aria-hidden="true"
                className="absolute -left-[26px] top-2 flex h-11 w-11 items-center justify-center rounded-full border-2 border-blush-300 bg-white text-xl"
              >
                {item.type === "work" ? "💼" : "🎓"}
              </span>

              <div className="sticker-card p-6 sm:p-8">
                <p className="chip">{item.period}</p>

                <h3 className="mt-4 font-display text-2xl font-bold text-plum-900">
                  {item.role}
                </h3>

                <p className="mt-1 font-semibold text-blush-700">
                  {item.organization}
                  {item.location ? ` · ${item.location}` : ""}
                </p>

                <ul className="mt-5 space-y-2 leading-7 text-plum-700">
                  {item.missions.map((mission) => (
                    <li key={mission} className="flex gap-3">
                      <span aria-hidden="true">🌸</span>
                      <span>{mission}</span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {item.technologies.map((tech) => (
                    <li key={tech} className="chip">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
