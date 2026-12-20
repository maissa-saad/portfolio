import Container from "@/components/Container";
import SectionTitle from "@/components/SectionTitle";
import SkillCategory from "@/components/SkillCategory";
import { skillGroups } from "@/data/skills";

export default function TechStack() {
  return (
    <section id="skills" className="py-24">
      <Container>
        <SectionTitle
          emoji="✨"
          title="Tech Stack"
          subtitle="Technologies and tools I use to design, automate and maintain reliable cloud infrastructures."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {skillGroups.map((group) => (
            <SkillCategory key={group.title} {...group} />
          ))}
        </div>
      </Container>
    </section>
  );
}
