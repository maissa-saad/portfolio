import { getExperiences } from "@/lib/content";

export async function GET() {
  const { data, source } = await getExperiences();

  return Response.json({ source, count: data.length, data });
}
