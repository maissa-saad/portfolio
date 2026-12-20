type SkillCategoryProps = {
  title: string;
  emoji: string;
  skills: string[];
};

export default function SkillCategory({
  title,
  emoji,
  skills,
}: SkillCategoryProps) {
  return (
    <div className="sticker-card p-8">
      <h3 className="mb-6 flex items-center gap-3 font-display text-2xl font-bold text-plum-900">
        <span aria-hidden="true">{emoji}</span>
        {title}
      </h3>

      <ul className="flex flex-wrap gap-3">
        {skills.map((skill) => (
          <li key={skill} className="chip">
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
}
