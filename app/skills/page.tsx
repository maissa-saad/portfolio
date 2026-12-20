import Container from "@/components/Container";
import SectionTitle from "@/components/SectionTitle";
import SkillCategory from "@/components/SkillCategory";
import { skillGroups } from "@/data/skills";

export default function SkillsPage() {
  return (
    <main className="min-h-screen pt-36 pb-24 sm:pt-32">
      <Container>
        <SectionTitle
          emoji="✨"
          title="Skills"
          subtitle="Technologies and tools I use to design, automate and maintain reliable cloud infrastructures."
        />

        <div className="grid gap-6">
          {skillGroups.map((group) => (
            <SkillCategory key={group.title} {...group} />
          ))}
        </div>
      </Container>
    </main>
  );
}
