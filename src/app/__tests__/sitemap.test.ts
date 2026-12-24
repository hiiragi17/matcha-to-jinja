import { afterEach, describe, expect, it, vi } from "vitest";
import * as api from "@/lib/api";
import sitemap from "../sitemap";

vi.mock("@/lib/api", () => ({ getGreenteas: vi.fn(), getTemples: vi.fn() }));

const meta = (total_pages: number) => ({ current_page: 1, total_pages, total_count: 0 });
const list = (key: string, ids: number[], pages: number) =>
  ({ [key]: ids.map((id) => ({ id })), meta: meta(pages) }) as never;

afterEach(() => vi.restoreAllMocks());

describe("sitemap", () => {
  it("全ページのスポットを ja / en の両方で載せ、相互の URL を付ける", async () => {
    vi.mocked(api.getGreenteas).mockResolvedValue(list("greenteas", [1], 1));
    vi.mocked(api.getTemples)
      .mockResolvedValueOnce(list("temples", [2], 2))
      .mockResolvedValueOnce(list("temples", [3], 2));

    const entries = await sitemap();
    const urls = entries.map((e) => new URL(e.url).pathname);

    expect(urls).toEqual(
      expect.arrayContaining(["/", "/en", "/greenteas/1", "/en/greenteas/1", "/temples/3"]),
    );
    const temple = entries.find((e) => e.url.endsWith("/en/temples/3"));
    expect(temple?.alternates?.languages).toEqual({
      ja: expect.stringMatching(/[^n]\/temples\/3$/),
      en: expect.stringMatching(/\/en\/temples\/3$/),
    });
    expect(urls.some((path) => /admin|mypage|routes|auth/.test(path))).toBe(false);
  });

  it("API が失敗しても固定ページは返す", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.mocked(api.getGreenteas).mockRejectedValue(new Error("down"));

    const entries = await sitemap();

    expect(entries).toHaveLength(12);
  });
});
