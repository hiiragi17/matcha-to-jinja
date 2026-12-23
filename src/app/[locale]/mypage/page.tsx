"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useSession } from "next-auth/react";
import Hairline from "@/components/brand/Hairline";
import Loader from "@/components/common/Loader";

export default function MyPage() {
  const t = useTranslations("MyPage");
  const tAuth = useTranslations("Auth");
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <Loader fullScreen />;
  }

  if (!session?.user) {
    return (
      <section className="mx-auto flex min-h-[60vh] w-full max-w-md flex-col items-center px-6 py-16 text-center">
        <p className="font-sans-jp text-[10px] font-medium tracking-[0.4em] text-olive">
          {t("requiredEyebrow")}
        </p>
        <h1 className="mt-3 font-mincho text-3xl font-semibold tracking-[0.05em] text-ink">
          {t("title")}
        </h1>
        <Hairline width={40} className="mt-5" />
        <p className="mt-5 font-serif-jp text-sm leading-[2] text-muted">
          {t("required")}
        </p>
        <Link
          href="/auth/login"
          className="mt-8 border border-olive px-5 py-2.5 font-mincho text-[13px] tracking-[0.15em] text-ink transition-colors hover:bg-olive hover:text-paper"
        >
          {tAuth("toLogin")}
        </Link>
      </section>
    );
  }

  const user = session.user;

  return (
    <section className="mx-auto w-full max-w-3xl px-6 py-16">
      <p className="font-sans-jp text-[10px] font-medium tracking-[0.4em] text-olive">
        {t("eyebrow")}
      </p>
      <h1 className="mt-3 font-mincho text-3xl font-semibold tracking-[0.05em] text-ink">
        {t("greeting", { name: user.name ?? t("guest") })}
      </h1>
      <Hairline width={40} className="mt-5" />

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Link
          href="/mypage/greentea-likes"
          className="border border-line-soft bg-paper px-6 py-7 transition-colors hover:bg-washi-bg"
        >
          <p className="font-sans-jp text-[10px] tracking-[0.3em] text-olive">
            FAVORITES — GREENTEA
          </p>
          <p className="mt-3 font-mincho text-xl text-ink">
            {t("greenteaLikes")}
          </p>
          <p className="mt-3 font-serif-jp text-xs leading-[1.9] text-muted">
            {t("greenteaLikesText")}
          </p>
        </Link>
        <Link
          href="/mypage/temple-likes"
          className="border border-line-soft bg-paper px-6 py-7 transition-colors hover:bg-washi-bg"
        >
          <p className="font-sans-jp text-[10px] tracking-[0.3em] text-bengara">
            FAVORITES — TEMPLES
          </p>
          <p className="mt-3 font-mincho text-xl text-ink">
            {t("templeLikes")}
          </p>
          <p className="mt-3 font-serif-jp text-xs leading-[1.9] text-muted">
            {t("templeLikesText")}
          </p>
        </Link>
        <Link
          href="/routes"
          className="border border-line-soft bg-paper px-6 py-7 transition-colors hover:bg-washi-bg sm:col-span-2"
        >
          <p className="font-sans-jp text-[10px] tracking-[0.3em] text-olive">
            MODEL COURSE
          </p>
          <p className="mt-3 font-mincho text-xl text-ink">{t("course")}</p>
          <p className="mt-3 font-serif-jp text-xs leading-[1.9] text-muted">
            {t("courseText")}
          </p>
        </Link>
        <Link
          href="/mypage/profile"
          className="border border-line-soft bg-paper px-6 py-7 transition-colors hover:bg-washi-bg sm:col-span-2"
        >
          <p className="font-sans-jp text-[10px] tracking-[0.3em] text-olive">
            PROFILE
          </p>
          <p className="mt-3 font-mincho text-xl text-ink">{t("profile")}</p>
          <p className="mt-3 font-serif-jp text-xs leading-[1.9] text-muted">
            {t("profileText")}
          </p>
        </Link>
      </div>
    </section>
  );
}
