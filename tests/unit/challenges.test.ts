import { expect, test } from "vitest";
import { challenges } from "../../src/content/challenges";
import { catalogSchema, challengeSchema } from "../../src/features/challenges/schema";

const [item] = challenges;
test.each([
  { entrypoint: "missing.js" }, { files: [...item.files, item.files[0]] },
  { tests: [item.tests[0], item.tests[0]] }, { logs: [] },
  { files: [{ ...item.files[0], editable: false }] },
  { entrypoint: "../checkout.js" }, { difficulty: "unknown" },
])("rejects invalid challenge %j", patch => {
  expect(challengeSchema.safeParse({ ...item, ...patch }).success).toBe(false);
});

test.each([{ slug: "other" }, { id: "BUG-999" }])("rejects catalog collisions %j", patch => {
  expect(catalogSchema.safeParse([item, { ...item, ...patch }]).success).toBe(false);
});

test("BUG-001 covers threshold and rounding regressions", () => {
  expect(item.id).toBe("BUG-001");
  expect(item.tests.map(t => [t.args[0], t.expected])).toEqual([
    [150, 135], [80, 80], [100, 100], [100.01, 90.01],
    [100.05, 90.05], [250, 225], [0, 0],
  ]);
});
