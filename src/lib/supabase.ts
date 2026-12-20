import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/*
  Server-side Supabase client.

  The URL and the publishable key come from environment variables that are
  NOT prefixed with NEXT_PUBLIC_, so they are never sent to the browser:
  only our own server code (pages and API routes) talks to the database.
  Which database is used (dev or prod) depends only on those variables.
*/

let client: SupabaseClient | null | undefined;

export function getSupabase(): SupabaseClient | null {
  if (client !== undefined) {
    return client;
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;

  client =
    url && key
      ? createClient(url, key, { auth: { persistSession: false } })
      : null;

  return client;
}

export function getAppEnv(): string {
  return process.env.APP_ENV ?? process.env.NODE_ENV ?? "unknown";
}
