import { getProjects } from "@/lib/content";

export async function GET() {
  const { data, source } = await getProjects();

  return Response.json({ source, count: data.length, data });
}
