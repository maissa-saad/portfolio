import ButtonLink from "@/components/ButtonLink";
import Container from "@/components/Container";

export default function Contact() {
  return (
    <section id="contact" className="bg-white/60 py-24">
      <Container>
        <div className="sticker-card p-8 text-center sm:p-14">
          <p aria-hidden="true" className="text-4xl">
            💌
          </p>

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
              href="/cv.pdf"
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
