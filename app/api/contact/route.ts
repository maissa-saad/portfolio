import { validateContact } from "@/lib/contact";
import { getSupabase } from "@/lib/supabase";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const result = validateContact(body);

  if (!result.ok) {
    return Response.json({ error: result.error }, { status: 400 });
  }

  // Honeypot: pretend it worked so bots learn nothing, but store nothing.
  if (result.isBot) {
    return Response.json({ ok: true }, { status: 201 });
  }

  const supabase = getSupabase();

  if (!supabase) {
    return Response.json(
      { error: "The database is not configured on this environment." },
      { status: 503 },
    );
  }

  const { error } = await supabase
    .from("contact_messages")
    .insert(result.value);

  if (error) {
    console.error(`[contact] insert failed: ${error.message}`);
    return Response.json(
      { error: "Your message could not be saved. Please try again later." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true }, { status: 201 });
}
