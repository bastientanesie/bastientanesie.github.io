import { describe, expect, it } from "vitest";
import { formatYearMonth } from "./year-month";

describe("formatYearMonth", () => {
  it.each([
    ["2023-03", "Mar 2023"],
    ["2024-12", "Dec 2024"],
    ["2025-01", "Jan 2025"],
  ])("formats %s in English as %s", (yearMonth, expected) => {
    expect(formatYearMonth(yearMonth, "en")).toBe(expected);
  });

  it.each([
    ["2016-11", "nov. 2016"],
    ["2018-02", "févr. 2018"],
    ["2023-03", "mars 2023"],
    ["2025-08", "août 2025"],
  ])("formats %s in French as %s", (yearMonth, expected) => {
    expect(formatYearMonth(yearMonth, "fr")).toBe(expected);
  });
});
