import { describe, expect, it } from "vitest";
import { localizePath } from "../localize-path";

describe("localizePath", () => {
  it.each([
    ["/mypage", "ja", "/mypage"],
    ["/mypage", "en", "/en/mypage"],
    ["/greenteas?page=2", "en", "/en/greenteas?page=2"],
    ["/", "en", "/en"],
    ["/?a=1", "en", "/en?a=1"],
    ["/en/mypage", "en", "/en/mypage"],
    ["/en/mypage", "ja", "/mypage"],
    ["/en", "ja", "/"],
    ["/english", "en", "/en/english"],
    ["/mypage", "fr", "/mypage"],
    ["/greenteas?q=a\\b", "en", "/en/greenteas?q=a\\b"],
    ["/en/mypage#a\\b", "ja", "/mypage#a\\b"],
  ])("%s (%s) → %s", (path, locale, expected) => {
    expect(localizePath(path, locale)).toBe(expected);
  });
});

describe("localizePath は外部サイトに向くパスを作らない", () => {
  it.each([
    "/en//example.org",
    "/en/\\example.org",
    "/ja//example.org",
    "/en/\t/example.org",
    "//example.org",
  ])("%j", (path) => {
    for (const locale of ["ja", "en"]) {
      const result = localizePath(path, locale);
      expect(new URL(result, "https://site.invalid").host).toBe("site.invalid");
    }
  });
});
