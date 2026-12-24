const DEFAULT_SITE_URL = "https://matcha-to-jinja.vercel.app";

// 公開サイトの基準 URL。NEXT_PUBLIC_SITE_URL が無い・壊れている場合は本番の URL を使う。
export const SITE_URL: URL = (() => {
  try {
    return new URL(process.env.NEXT_PUBLIC_SITE_URL ?? DEFAULT_SITE_URL);
  } catch {
    return new URL(DEFAULT_SITE_URL);
  }
})();
