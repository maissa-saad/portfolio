import Container from "@/components/Container";
import SectionTitle from "@/components/SectionTitle";
import { Flower } from "@/components/icons";

const highlights = [
  { emoji: "🎓", label: "Master's in Cloud & DevOps", detail: "Sorbonne University" },
  { emoji: "💼", label: "DevOps apprentice", detail: "Safran Helicopter Engines" },
  { emoji: "🐳", label: "Containers & CI/CD", detail: "Docker, Kubernetes, GitLab" },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-white/60 py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Flower className="absolute -right-8 top-12 h-32 w-32 rotate-12 text-blush-200" />
        <Flower className="absolute bottom-10 left-[44%] hidden h-6 w-6 text-blush-300 sm:block" />
      </div>

      <Container>
        <SectionTitle emoji="🌸" title="About Me" />

        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-6 text-lg leading-8 text-plum-700">
            <p>
              I am currently pursuing a Master&apos;s degree in Cloud &amp; DevOps
              at Sorbonne University, and since October 2026 I work as a DevOps
              apprentice at Safran Helicopter Engines.
            </p>

            <p>
              What I enjoy most about DevOps is that it connects every part of
              software engineering, from development and infrastructure to
              deployment and automation. Rather than focusing on a single
              technology, I like understanding how all the pieces work together.
            </p>

            <p>
              Through my apprenticeship and my team projects, I have learned to
              adapt quickly to new technologies, collaborate efficiently, and
              take ownership of technical decisions. I enjoy learning by
              building real solutions and continuously improving the way they
              are delivered.
            </p>
          </div>

          <ul className="space-y-4">
            {highlights.map((item) => (
              <li key={item.label} className="sticker-card flex items-center gap-4 p-5">
                <span
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blush-100 text-2xl"
                >
                  {item.emoji}
                </span>
                <div>
                  <p className="font-display text-lg font-semibold text-plum-900">
                    {item.label}
                  </p>
                  <p className="text-sm font-semibold text-plum-700">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
