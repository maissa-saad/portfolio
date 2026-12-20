import Container from "@/components/Container";
import ButtonLink from "@/components/ButtonLink";
import SectionTitle from "@/components/SectionTitle";

export default function CVPage() {
  return (
    <main className="min-h-screen pt-36 pb-24 sm:pt-32">
      <Container>
        <SectionTitle
          emoji="📄"
          title="Curriculum Vitae"
          subtitle="Download my latest CV as a PDF."
        />

        <ButtonLink
          href="/cv.pdf"
          target="_blank"
          rel="noopener noreferrer"
          external
        >
          <span aria-hidden="true">💌</span> Download CV
        </ButtonLink>
      </Container>
    </main>
  );
}
