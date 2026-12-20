import Container from "@/components/Container";
import ButtonLink from "@/components/ButtonLink";
import SectionTitle from "@/components/SectionTitle";
import { withBase } from "@/lib/paths";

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
          href={withBase("/cv.pdf")}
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
