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
  ])("%s (%s) → %s", (path, locale, expected) => {
    expect(localizePath(path, locale)).toBe(expected);
  });
});
