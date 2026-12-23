"use client";

// not-found の setRequestLocale("ja") がリクエスト単位のロケールを上書きするため、Provider の文言を読む。
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";
import Logo from "@/components/brand/Logo";
import Navigation from "@/components/layout/Navigation";
import HeaderAuth from "@/components/auth/HeaderAuth";

export default function Header() {
  const t = useTranslations("Header");

  return (
    <header className="grid grid-cols-[auto_1fr_auto] items-center gap-3 border-b border-line px-4 sm:px-6 py-[18px] sm:gap-8 md:px-12">
      <Link
        href="/"
        aria-label={t("homeLabel")}
        className="inline-flex items-center gap-2 sm:gap-2.5"
      >
        <Logo variant="compact" size={42} priority />
        <span className="whitespace-nowrap font-mincho text-base font-semibold tracking-[0.04em] text-ink sm:text-lg sm:tracking-[0.08em] lg:text-xl">
          抹茶と神社。
        </span>
      </Link>

      <nav className="hidden justify-center lg:flex">
        <Navigation />
      </nav>

      {/* 右端エリア: 主要ナビはモバイルでは画面下部の BottomTabBar に譲り、ここは認証まわりのみ表示する。 */}
      <div className="flex items-center gap-3 justify-self-end sm:gap-4">
        <LanguageSwitcher />
        <HeaderAuth />
      </div>
    </header>
  );
}
