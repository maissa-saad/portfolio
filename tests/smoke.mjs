// Smoke test for the static GitHub Pages site (it has no API routes to call).
// Usage: BASE_URL=https://<user>.github.io/portfolio npm run test:smoke
import { test } from "node:test";
import assert from "node:assert/strict";

const BASE_URL = (process.env.BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");

const pages = [
  ["/", /Ma[ïi]ssa/],
  ["/projects/", /Marque-page/],
  ["/skills/", /Docker/],
  ["/contact/", /Send me a message/],
  ["/about/", /Ma[ïi]ssa/],
];

for (const [path, expected] of pages) {
  test(`GET ${path} returns 200 and the expected content`, async () => {
    const res = await fetch(`${BASE_URL}${path}`);
    assert.equal(res.status, 200);
    assert.match(await res.text(), expected);
  });
}

test("GET /cv.pdf is served", async () => {
  const res = await fetch(`${BASE_URL}/cv.pdf`);
  assert.equal(res.status, 200);
});
