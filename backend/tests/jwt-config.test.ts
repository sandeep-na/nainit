import { test } from "node:test";
import assert from "node:assert/strict";
import { getJwtSecret } from "../src/utils/sendToken.js";

test("JWT configuration refuses missing, short, and placeholder secrets", () => {
  const original = process.env.JWT_SECRET;
  try {
    for (const secret of [undefined, "short", "dev-secret-change-me", "replace-with-a-long-random-string"]) {
      if (secret === undefined) delete process.env.JWT_SECRET;
      else process.env.JWT_SECRET = secret;
      assert.throws(() => getJwtSecret(), /JWT_SECRET/);
    }
    process.env.JWT_SECRET = "test-only-secret-with-at-least-32-characters";
    assert.equal(getJwtSecret(), process.env.JWT_SECRET);
  } finally {
    if (original === undefined) delete process.env.JWT_SECRET;
    else process.env.JWT_SECRET = original;
  }
});
