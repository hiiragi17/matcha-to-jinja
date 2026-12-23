"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useSession } from "next-auth/react";
import UserMenu from "@/components/auth/UserMenu";

export default function HeaderAuth() {
  const { data: session } = useSession();
  const t = useTranslations("Header");

  // 静的ページを維持するため、未ログインの UI を初期レンダリングのデフォルトにする。
  // セッションがある場合のみハイドレーション後に UserMenu に切り替わる。
  if (!session?.user) {
    return (
      <>
        <Link
          href="/auth/login"
          className="hidden font-sans-jp text-xs tracking-[0.06em] text-muted transition-colors hover:text-ink lg:inline-flex"
        >
          <span aria-hidden="true">♡</span> {t("favorites")}
        </Link>
        <Link
          href="/auth/login"
          className="whitespace-nowrap border border-olive px-3.5 py-1.5 font-mincho text-[13px] text-ink transition-colors hover:bg-olive hover:text-paper"
        >
          {t("login")}
        </Link>
      </>
    );
  }

  return (
    <>
      <Link
        href="/mypage"
        className="hidden font-sans-jp text-xs tracking-[0.06em] text-muted transition-colors hover:text-ink lg:inline-flex"
      >
        <span aria-hidden="true">♡</span> {t("favorites")}
      </Link>
      <UserMenu user={session.user} />
    </>
  );
}
