import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import Hairline from "@/components/brand/Hairline";
import RouteCreateForm from "@/components/route/RouteCreateForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: "Routes" });
  return { title: t("create") };
}

export default async function NewRoutePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations({ locale: locale as Locale, namespace: "Routes" });
  return (
    <section className="mx-auto w-full max-w-3xl px-6 py-16">
      <div className="mb-6">
        <Link
          href="/routes"
          className="font-sans-jp text-xs tracking-[0.15em] text-olive transition-colors hover:text-olive-dark"
        >
          {t("backToList")}
        </Link>
      </div>
      <p className="font-sans-jp text-[10px] font-medium tracking-[0.4em] text-olive">
        MODEL COURSE / NEW
      </p>
      <h1 className="mt-3 font-mincho text-3xl font-semibold tracking-[0.05em] text-ink">
        {t("create")}
      </h1>
      <Hairline width={40} className="mt-5" />

      <div className="mt-10">
        <RouteCreateForm />
      </div>
    </section>
  );
}
