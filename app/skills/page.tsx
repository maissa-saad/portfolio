import Container from "@/components/Container";
import SectionTitle from "@/components/SectionTitle";
import SkillCategory from "@/components/SkillCategory";
import { getSkillGroups } from "@/lib/content";

// Re-read the database at most once a minute (Incremental Static Regeneration).
export const revalidate = 60;

export default async function SkillsPage() {
  const { data: skillGroups } = await getSkillGroups();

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
