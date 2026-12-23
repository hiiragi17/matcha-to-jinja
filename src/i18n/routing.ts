import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["ja", "en"],
  defaultLocale: "ja",
  // ja は既存 URL のまま（/greenteas）、それ以外は /en/greenteas のように接頭辞を付ける。
  localePrefix: "as-needed",
  // 接頭辞の無い URL は、言語切替で選んだ Cookie → ブラウザの Accept-Language の順で振り分ける。
  // どちらも該当しなければ ja。/en 付きの URL はそのまま en で表示する。
  localeDetection: true,
  // 既定はブラウザを閉じると消えるため、選んだ言語を 1 年保持する。
  localeCookie: { maxAge: 60 * 60 * 24 * 365 },
});

export type Locale = (typeof routing.locales)[number];
