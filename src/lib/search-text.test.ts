import { expect, test } from "vitest";
import { toSearchText } from "./search-text";

test("ignores case", () => {
  expect(toSearchText("DevOps")).toBe("devops");
});

test("ignores accents, composed or not", () => {
  expect(toSearchText("Équipe")).toBe("equipe");
  expect(toSearchText("E\u0301quipe")).toBe("equipe");
});
