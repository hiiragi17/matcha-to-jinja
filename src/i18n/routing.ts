import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["ja", "en"],
  defaultLocale: "ja",
  // ja は既存 URL のまま（/greenteas）、それ以外は /en/greenteas のように接頭辞を付ける。
  localePrefix: "as-needed",
  // 翻訳が揃うまでは Accept-Language / Cookie による自動振り分けをしない。
  // 現状 /en は大半の画面が日本語の文言のままなので、自動で飛ばすと海外ユーザーが日本語ページに誘導される。
  // それまでは LanguageSwitcher で選んでもらい、文言の切り出しが終わったら true に切り替える。
  localeDetection: false,
});

export type Locale = (typeof routing.locales)[number];
