"use client";

import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import Hairline from "@/components/brand/Hairline";

export default function NotFoundContent() {
  const t = useTranslations("NotFound");
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <p className="font-mincho text-[64px] font-semibold leading-none tracking-[0.05em] text-line">
        404
      </p>
      <p className="mt-4 font-sans-jp text-[10px] font-medium tracking-[0.4em] text-olive">
        {t("eyebrow")}
      </p>
      <h1 className="mt-3 font-mincho text-2xl font-semibold tracking-[0.05em] text-ink">
        {t("title")}
      </h1>
      <Hairline width={40} className="mt-5" />
      <p className="mt-5 max-w-md font-serif-jp text-sm leading-[2] text-muted">
        {t("moved")}
        <br />
        {t("retry")}
      </p>
      <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
        <Link
          href="/"
          className="border border-olive px-6 py-2.5 font-mincho text-[13px] tracking-[0.15em] text-ink transition-colors hover:bg-olive hover:text-paper"
        >
          {t("top")}
        </Link>
        <Link
          href="/greenteas"
          className="border border-line px-6 py-2.5 font-mincho text-[13px] tracking-[0.15em] text-muted transition-colors hover:border-olive hover:text-ink"
        >
          {t("greenteas")}
        </Link>
      </div>
    </section>
  );
}
