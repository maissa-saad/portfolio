import ButtonLink from "@/components/ButtonLink";
import Container from "@/components/Container";
import { Flower } from "@/components/icons";
import { withBase } from "@/lib/paths";

export default function Contact() {
  return (
    <section id="contact" className="bg-white/60 py-24">
      <Container>
        <div className="sticker-card p-8 text-center sm:p-14">
          <div
            aria-hidden="true"
            className="flex items-center justify-center gap-3"
          >
            <Flower className="h-5 w-5 text-blush-300" />
            <Flower className="h-8 w-8 text-blush-400" />
            <Flower className="h-5 w-5 text-blush-300" />
          </div>

          <h2 className="mt-3 font-display text-4xl font-bold text-plum-900 sm:text-5xl">
            Let&apos;s talk Cloud &amp; DevOps!
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-plum-700">
            I&apos;m always happy to exchange about cloud, automation and DevOps
            practices. If you think my profile could be a good fit for your
            team, feel free to reach out.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <ButtonLink href="/contact">
              <span aria-hidden="true">💌</span> Contact Me
            </ButtonLink>

            <ButtonLink
              href={withBase("/cv.pdf")}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              external
            >
              <span aria-hidden="true">📄</span> Download CV
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
