import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

test("konfigurasi production memasang security headers", () => {
  const source = readFileSync("next.config.ts", "utf8");
  for (const header of ["X-Content-Type-Options", "X-Frame-Options", "Referrer-Policy", "Permissions-Policy", "Strict-Transport-Security"]) assert.match(source, new RegExp(header));
  assert.match(source, /poweredByHeader:\s*false/);
});

