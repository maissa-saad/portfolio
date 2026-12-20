import Container from "@/components/Container";
import ButtonLink from "@/components/ButtonLink";
import { Flower, Sparkle } from "@/components/icons";
import { withBase } from "@/lib/paths";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-40 pb-24 sm:pt-44">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Flower className="animate-spin-slow absolute -right-10 top-32 h-44 w-44 text-blush-200 sm:right-[6%] sm:h-60 sm:w-60" />
        <Flower className="animate-float absolute right-[31%] top-64 hidden h-10 w-10 text-blush-300 sm:block" />
        <Flower className="absolute -left-8 bottom-6 hidden h-28 w-28 rotate-12 text-blush-200 lg:block" />
        <Sparkle className="absolute right-[40%] bottom-28 h-4 w-4 text-butter-200" />
      </div>

      <Container>
        <div className="relative max-w-3xl">
          <span className="chip">
            <Flower className="h-4 w-4 text-blush-400" />
            Cloud • DevOps • Automation
          </span>

          <h1 className="mt-8 font-display text-6xl font-bold tracking-tight text-plum-900 md:text-8xl">
            Maïssa <span className="text-gradient">Saad</span>
          </h1>

          <p className="mt-5 font-display text-2xl font-semibold text-blush-700 md:text-3xl">
            Building reliable cloud infrastructures through automation
          </p>

          <p className="mt-8 max-w-2xl text-lg leading-9 text-plum-700">
            Master&apos;s student in Cloud &amp; DevOps at Sorbonne University and
            DevOps apprentice at Safran Helicopter Engines. I enjoy designing
            infrastructures, automating deployments, and understanding how
            technologies work together to build scalable, reliable and
            maintainable systems.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href="/projects">View Projects</ButtonLink>

            <ButtonLink
              href={withBase("/cv.pdf")}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              external
            >
              Download CV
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
