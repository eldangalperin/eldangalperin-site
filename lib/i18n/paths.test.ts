import { describe, expect, it } from "vitest";
import { localePath, switchLocalePath } from "./paths";

describe("localePath", () => {
  it.each([
    ["en", "/", "/"],
    ["en", "/work/x", "/work/x"],
    ["he", "/", "/he"],
    ["he", "/#work", "/he#work"],
    ["he", "/work/x", "/he/work/x"],
  ] as const)("%s %s is %s", (locale, path, want) => {
    expect(localePath(locale, path)).toBe(want);
  });
});

describe("switchLocalePath", () => {
  it.each([
    ["/he/work/x", "en", "/work/x"],
    ["/he", "en", "/"],
    ["/", "he", "/he"],
    ["/work/x", "he", "/he/work/x"],
    // Only starts with "/he": not a Hebrew URL.
    ["/hello", "he", "/he/hello"],
    ["/hello", "en", "/hello"],
  ] as const)("%s to %s is %s", (pathname, to, want) => {
    expect(switchLocalePath(pathname, to)).toBe(want);
  });
});
