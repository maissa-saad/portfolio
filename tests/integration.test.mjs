// Integration tests: they call a RUNNING site over HTTP (GET and POST).
// The same file is used for every environment, only BASE_URL changes:
//   local :  BASE_URL=http://localhost:3000            (default)
//   prod  :  BASE_URL=https://<your-site>.vercel.app
// Set REQUIRE_DB=true to make the tests fail if the database is not connected.
import { test } from "node:test";
import assert from "node:assert/strict";

const BASE_URL = (process.env.BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const REQUIRE_DB = process.env.REQUIRE_DB === "true";

const get = (path) => fetch(`${BASE_URL}${path}`);
const post = (path, body) =>
  fetch(`${BASE_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });

// Marker so test messages can be found and deleted later in Supabase.
const TEST_MESSAGE = {
  name: "[integration-test]",
  email: "integration-test@example.com",
  message: "Automated integration test message, safe to delete.",
};

let databaseConfigured = false;

test(`GET /api/health (${BASE_URL})`, async () => {
  const res = await get("/api/health");
  const body = await res.json();
  console.log(`  environment=${body.environment} database=${JSON.stringify(body.database)}`);
  databaseConfigured = body.database?.configured === true;
  if (REQUIRE_DB) {
    assert.equal(res.status, 200);
    assert.equal(body.database.reachable, true);
  }
  assert.equal(body.status === "ok" || res.status === 503, true);
  assert.ok(["development", "production", "test"].includes(body.environment));
});

for (const resource of ["projects", "experiences", "skills"]) {
  test(`GET /api/${resource} returns a non-empty list`, async () => {
    const res = await get(`/api/${resource}`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.ok(Array.isArray(body.data), "data must be an array");
    assert.ok(body.count > 0, "count must be > 0");
    assert.equal(body.count, body.data.length);
    if (REQUIRE_DB) assert.equal(body.source, "database");
  });
}

test("GET / returns the home page", async () => {
  const res = await get("/");
  assert.equal(res.status, 200);
  assert.match(await res.text(), /Ma[ïi]ssa/);
});

test("POST /api/contact rejects invalid data (400)", async () => {
  const res = await post("/api/contact", { name: "", email: "not-an-email", message: "" });
  assert.equal(res.status, 400);
  assert.ok((await res.json()).error);
});

test("POST /api/contact rejects invalid JSON (400)", async () => {
  const res = await post("/api/contact", "{not json");
  assert.equal(res.status, 400);
});

test("POST /api/contact ignores bots (honeypot) without storing", async () => {
  const res = await post("/api/contact", { ...TEST_MESSAGE, website: "http://spam.example" });
  assert.equal(res.status, 201);
});

test("POST /api/contact stores a valid message (201)", async (t) => {
  if (!databaseConfigured && !REQUIRE_DB) {
    const res = await post("/api/contact", TEST_MESSAGE);
    assert.equal(res.status, 503); // no database configured: clean error, no crash
    t.diagnostic("database not configured: expected 503");
    return;
  }
  const res = await post("/api/contact", TEST_MESSAGE);
  assert.equal(res.status, 201);
  assert.deepEqual(await res.json(), { ok: true });
});
