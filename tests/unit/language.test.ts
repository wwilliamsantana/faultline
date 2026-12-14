import { test, expect } from "vitest";
import { challenges } from "../../src/content/challenges";
import { incidents, terms } from "../../src/i18n/incidents";

test.each(challenges)("Brazilian Portuguese covers $id", item => {
  const copy = incidents[item.id];
  expect(copy.cases).toHaveLength(item.tests.length);
  expect(copy.hints).toHaveLength(item.hints.length);
  expect(terms[item.category]).toBeTruthy();
});
