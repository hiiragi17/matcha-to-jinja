"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

// 切替先の言語の表記で出す（読めない言語の画面に来ても、自分の言語を見つけられるように）。
const CLASS_NAME =
  "whitespace-nowrap font-sans-jp text-xs tracking-[0.06em] text-muted transition-colors hover:text-ink";

const TARGETS = {
  ja: { locale: "en", text: "EN", name: "English" },
  en: { locale: "ja", text: "日本語", name: undefined },
} as const;

function SwitchLink({ query }: { query: string }) {
  const pathname = usePathname();
  const target = TARGETS[useLocale()];

  return (
    <Link
      href={query ? `${pathname}?${query}` : pathname}
      locale={target.locale}
      lang={target.locale}
      hrefLang={target.locale}
      aria-label={target.name}
      className={CLASS_NAME}
    >
      {target.text}
    </Link>
  );
}

// クエリが分かる前に押すと条件が落ちるため、それまでは押せない表示にする。
function SwitchPlaceholder() {
  return <span className={CLASS_NAME}>{TARGETS[useLocale()].text}</span>;
}

function SwitchLinkWithQuery() {
  return <SwitchLink query={useSearchParams().toString()} />;
}

// 検索条件などのクエリは言語を切り替えても残す。
// useSearchParams は Suspense がないと静的ページを CSR に落とすため、境界で包む。
export default function LanguageSwitcher() {
  return (
    <Suspense fallback={<SwitchPlaceholder />}>
      <SwitchLinkWithQuery />
    </Suspense>
  );
}
