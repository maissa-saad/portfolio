import type { Project } from "@/data/projects";

export default function ProjectCard({
  emoji,
  title,
  year,
  team,
  description,
  challenge,
  solution,
  technologies,
  skills,
}: Project) {
  return (
    <article className="sticker-card p-8">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <span
            aria-hidden="true"
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blush-100 text-3xl"
          >
            {emoji}
          </span>

          <h2 className="font-display text-2xl font-bold text-plum-900 sm:text-3xl">
            {title}
          </h2>
        </div>

        <span className="chip">{year}</span>
      </div>

      {team && (
        <p className="mt-4 text-sm font-semibold text-blush-700">
          <span aria-hidden="true">👯 </span>
          {team}
        </p>
      )}

      <p className="mt-4 leading-8 text-plum-700">{description}</p>

      <ul className="mt-6 flex flex-wrap gap-2">
        {technologies.map((tech) => (
          <li key={tech} className="chip">
            {tech}
          </li>
        ))}
      </ul>

      <div className="mt-8">
        <h3 className="font-display text-lg font-semibold text-plum-900">
          <span aria-hidden="true">🎯 </span>The Challenge
        </h3>
        <p className="mt-2 leading-7 text-plum-700">{challenge}</p>
      </div>

      <div className="mt-6">
        <h3 className="font-display text-lg font-semibold text-plum-900">
          <span aria-hidden="true">💡 </span>The Solution
        </h3>
        <p className="mt-2 leading-7 text-plum-700">{solution}</p>
      </div>

      <div className="mt-6">
        <h3 className="font-display text-lg font-semibold text-plum-900">
          <span aria-hidden="true">🌟 </span>Skills Developed
        </h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {skills.map((skill) => (
            <li
              key={skill}
              className="rounded-xl bg-lilac-200 px-3 py-1.5 text-sm font-semibold text-plum-900"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
