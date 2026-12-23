import { http, HttpResponse } from "msw";
import { describe, expect, it } from "vitest";
import { server } from "@tests/msw/server";
import { withLocale } from "../client";
import { getGenres } from "../genres";
import { getGreenteas } from "../greenteas";

describe("locale クエリ", () => {
  it.each([
    ["/genres", undefined, "/genres"],
    ["/genres", "ja", "/genres"],
    ["/genres", "fr", "/genres"],
    ["/genres", "en", "/genres?locale=en"],
    ["/greenteas?page=2", "en", "/greenteas?page=2&locale=en"],
  ])("withLocale(%s, %s) → %s", (endpoint, locale, expected) => {
    expect(withLocale(endpoint, locale)).toBe(expected);
  });

  it("locale=en を渡したときだけリクエストに付く", async () => {
    const seen: (string | null)[] = [];
    server.use(
      http.get("*/api/v1/:resource", ({ request }) => {
        seen.push(new URL(request.url).searchParams.get("locale"));
        return HttpResponse.json({});
      }),
    );

    await getGreenteas({ page: 2 }, undefined, "en");
    await getGenres("en");
    await getGenres();

    expect(seen).toEqual(["en", "en", null]);
  });
});
