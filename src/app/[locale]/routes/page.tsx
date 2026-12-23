import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import Hairline from "@/components/brand/Hairline";
import RouteList from "@/components/route/RouteList";

type SearchParams = { page?: string };

export default async function RoutesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<SearchParams>;
}) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations({ locale: locale as Locale, namespace: "Routes" });
  const sp = await searchParams;
  const page = Math.max(1, Math.floor(Number(sp.page)) || 1);

  return (
    <section className="mx-auto w-full max-w-3xl px-6 py-16">
      <p className="font-sans-jp text-[10px] font-medium tracking-[0.4em] text-olive">
        {t("eyebrow")}
      </p>
      <h1 className="mt-3 font-mincho text-3xl font-semibold tracking-[0.05em] text-ink">
        {t("title")}
      </h1>
      <Hairline width={40} className="mt-5" />
      <p className="mt-5 font-serif-jp text-sm leading-[2] text-muted">
        {t("lead")}
      </p>

      <div className="mt-10">
        <RouteList page={page} />
      </div>
    </section>
  );
}
