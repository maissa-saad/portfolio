import Container from "@/components/Container";
import SectionTitle from "@/components/SectionTitle";
import { Flower } from "@/components/icons";
import SkillCategory from "@/components/SkillCategory";
import { getSkillGroups } from "@/lib/content";

export default async function TechStack() {
  const { data: skillGroups } = await getSkillGroups();

  return (
    <section id="skills" className="relative overflow-hidden py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Flower className="absolute right-[20%] top-10 hidden h-7 w-7 text-blush-300 sm:block" />
        <Flower className="absolute -right-12 bottom-28 h-36 w-36 -rotate-6 text-blush-200" />
      </div>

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
