import { config } from "@/proxy";
import { routing } from "../routing";

describe("routing", () => {
  it("ja を既定ロケールとし、ja の URL に接頭辞を付けない（既存 URL を維持する）", () => {
    expect(routing.defaultLocale).toBe("ja");
    expect(routing.locales).toEqual(["ja", "en"]);
    expect(routing.localePrefix).toBe("as-needed");
  });

  it("翻訳が揃うまでは Accept-Language / Cookie による自動振り分けをしない", () => {
    expect(routing.localeDetection).toBe(false);
  });
});

describe("proxy の適用範囲", () => {
  // Next.js の matcher は先頭の / から末尾までに完全一致させるので、同じ意味の正規表現で確かめる
  const applies = (path: string) =>
    new RegExp(`^${config.matcher}$`).test(path);

  it.each(["/", "/greenteas", "/greenteas/1", "/en", "/en/greenteas", "/mypage"])(
    "ページ %s には適用する",
    (path) => {
      expect(applies(path)).toBe(true);
    },
  );

  it.each([
    "/api/auth/session",
    "/_next/static/chunks/app.js",
    "/favicon.ico",
    "/manifest.webmanifest",
    "/apple-icon.png",
    // 拡張子が無いため「拡張子付きファイルの除外」では漏れる。ロケール付きに書き換えると 404 になる
    "/opengraph-image",
    "/twitter-image",
  ])("%s には適用しない", (path) => {
    expect(applies(path)).toBe(false);
  });
});
