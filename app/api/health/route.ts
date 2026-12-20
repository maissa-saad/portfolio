import { getAppEnv, getSupabase } from "@/lib/supabase";

/*
  Health check used by the integration tests and by humans:
  tells which environment is running and whether the database answers.
*/
export async function GET() {
  const environment = getAppEnv();
  const supabase = getSupabase();

  if (!supabase) {
    return Response.json({
      status: "ok",
      environment,
      database: { configured: false, reachable: false },
    });
  }

  const { error } = await supabase
    .from("projects")
    .select("id", { count: "exact", head: true });

  const reachable = !error;

  return Response.json(
    {
      status: reachable ? "ok" : "degraded",
      environment,
      database: { configured: true, reachable },
    },
    { status: reachable ? 200 : 503 },
  );
}
