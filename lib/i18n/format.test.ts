import { expect, it } from "vitest";
import { monthLabel } from "./format";

it("names the month in the page's language", () => {
  expect(monthLabel("2026-12", "he")).toBe("דצמבר 2026");
  expect(monthLabel("2026-12", "en")).toBe("December 2026");
});

it("keeps January in its own year", () => {
  expect(monthLabel("2027-01", "en")).toBe("January 2027");
});
