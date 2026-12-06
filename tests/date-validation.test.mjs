import assert from "node:assert/strict";
import { test } from "node:test";
import { isActualDate, isIsoDate, jakartaToday } from "../src/lib/date.ts";

test("tanggal kalender divalidasi secara nyata", () => {
  assert.equal(isIsoDate("2026-12-06"), true);
  assert.equal(isIsoDate("2026-02-29"), false);
  assert.equal(isIsoDate("2024-02-29"), true);
  assert.equal(isIsoDate("2026-13-01"), false);
  assert.equal(isIsoDate("2026-04-31"), false);
});

test("tanggal aktual mengikuti Asia Jakarta dan menolak masa depan", () => {
  const instant = new Date("2026-12-05T18:30:00.000Z");
  assert.equal(jakartaToday(instant), "2026-12-06");
  assert.equal(isActualDate("2999-01-01"), false);
});

