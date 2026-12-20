import { getSupabase } from "@/lib/supabase";
import { projects as staticProjects, type Project } from "@/data/projects";
import {
  experiences as staticExperiences,
  type Experience,
} from "@/data/experiences";
import { skillGroups as staticSkillGroups, type SkillGroup } from "@/data/skills";

/*
  Content layer: pages never talk to the database directly.
  They call these functions, which read from Supabase and fall back to the
  static files in src/data if the database is not configured, is empty or is
  unreachable. The site therefore never shows an empty page.
*/

export type ContentSource = "database" | "static";

export type Content<T> = {
  data: T[];
  source: ContentSource;
};

type ProjectRow = Omit<Project, "team"> & { team: string | null };
type ExperienceRow = Omit<Experience, "location"> & { location: string | null };
type SkillGroupRow = SkillGroup & { id: number };

async function readTable<Row, Item>(
  table: string,
  map: (row: Row) => Item,
  fallback: Item[],
): Promise<Content<Item>> {
  const supabase = getSupabase();

  if (!supabase) {
    return { data: fallback, source: "static" };
  }

  const { data, error } = await supabase
    .from(table)
    .select("*")
    .order("position", { ascending: true });

  if (error) {
    console.error(`[content] could not read "${table}": ${error.message}`);
    return { data: fallback, source: "static" };
  }

  if (!data || data.length === 0) {
    return { data: fallback, source: "static" };
  }

  return { data: (data as Row[]).map(map), source: "database" };
}

export function getProjects(): Promise<Content<Project>> {
  return readTable<ProjectRow, Project>(
    "projects",
    (row) => ({ ...row, team: row.team ?? undefined }),
    staticProjects,
  );
}

export function getExperiences(): Promise<Content<Experience>> {
  return readTable<ExperienceRow, Experience>(
    "experiences",
    (row) => ({ ...row, location: row.location ?? undefined }),
    staticExperiences,
  );
}

export function getSkillGroups(): Promise<Content<SkillGroup>> {
  return readTable<SkillGroupRow, SkillGroup>(
    "skill_groups",
    (row) => ({
      emoji: row.emoji,
      title: row.title,
      skills: row.skills,
    }),
    staticSkillGroups,
  );
}
