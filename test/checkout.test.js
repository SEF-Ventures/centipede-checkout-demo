import assert from "node:assert/strict";
import test from "node:test";
import { formatCheckoutDate } from "../src/checkout.js";

test("formats checkout date in UTC", () => {
  assert.equal(formatCheckoutDate("2026-12-08T12:00:00Z"), "2026-12-08");
});
