import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import Hairline from "@/components/brand/Hairline";
import RouteEditForm from "@/components/route/RouteEditForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: "Routes" });
  return { title: t("edit") };
}

type RouteParams = { locale: string; id: string };

export default async function EditRoutePage({
  params,
}: {
  params: Promise<RouteParams>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations({ locale: locale as Locale, namespace: "Routes" });

  return (
    <section className="mx-auto w-full max-w-3xl px-6 py-16">
      <div className="mb-6">
        <Link
          href={`/routes/${id}`}
          className="font-sans-jp text-xs tracking-[0.15em] text-olive transition-colors hover:text-olive-dark"
        >
          {t("backToDetail")}
        </Link>
      </div>
      <p className="font-sans-jp text-[10px] font-medium tracking-[0.4em] text-olive">
        MODEL COURSE / EDIT
      </p>
      <h1 className="mt-3 font-mincho text-3xl font-semibold tracking-[0.05em] text-ink">
        {t("edit")}
      </h1>
      <Hairline width={40} className="mt-5" />

      <div className="mt-10">
        <RouteEditForm id={id} />
      </div>
    </section>
  );
}
