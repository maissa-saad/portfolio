import { getSkillGroups } from "@/lib/content";

export async function GET() {
  const { data, source } = await getSkillGroups();

  return Response.json({ source, count: data.length, data });
}
