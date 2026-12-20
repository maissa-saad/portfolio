import Container from "@/components/Container";
import ButtonLink from "@/components/ButtonLink";
import { Heart, Sparkle } from "@/components/icons";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-40 pb-24 sm:pt-44">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Sparkle className="animate-twinkle absolute left-[8%] top-40 h-8 w-8 text-blush-300" />
        <Sparkle className="animate-twinkle absolute right-[12%] top-48 h-6 w-6 text-lilac-400" />
        <Heart className="animate-float absolute right-[8%] top-72 hidden h-12 w-12 text-blush-300 sm:block" />
        <span className="animate-float absolute right-[20%] bottom-24 hidden text-6xl sm:block">
          ☁️
        </span>
        <span className="animate-float absolute left-[4%] bottom-16 hidden text-5xl lg:block">
          🎀
        </span>
        <Sparkle className="animate-twinkle absolute bottom-32 right-[35%] h-5 w-5 text-butter-200" />
      </div>

      <Container>
        <div className="relative max-w-3xl">
          <span className="chip">☁️ Cloud • DevOps • Automation</span>

          <h1 className="mt-8 font-display text-6xl font-bold tracking-tight text-plum-900 md:text-8xl">
            Maïssa <span className="text-blush-600">Saad</span>
          </h1>

          <p className="mt-5 font-display text-2xl font-semibold text-blush-700 md:text-3xl">
            Building reliable cloud infrastructures through automation{" "}
            <span aria-hidden="true">✨</span>
          </p>

          <p className="mt-8 max-w-2xl text-lg leading-9 text-plum-700">
            Master&apos;s student in Cloud &amp; DevOps at Sorbonne University and
            DevOps apprentice at Safran Helicopter Engines. I enjoy designing
            infrastructures, automating deployments, and understanding how
            technologies work together to build scalable, reliable and
            maintainable systems.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href="/projects">
              <span aria-hidden="true">🎀</span> View Projects
            </ButtonLink>

            <ButtonLink
              href="/cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              external
            >
              <span aria-hidden="true">💌</span> Download CV
            </ButtonLink>
          </div>

          <ul className="mt-10 flex flex-wrap gap-3">
            <li className="chip">📍 France</li>
            <li className="chip">🎓 Sorbonne University</li>
            <li className="chip">💼 Safran Helicopter Engines</li>
          </ul>
        </div>
      </Container>
    </section>
  );
}
