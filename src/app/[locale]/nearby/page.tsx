import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import Hairline from "@/components/brand/Hairline";
import NearbyMap from "@/components/map/NearbyMap";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: "Nearby" });
  return { title: t("metaTitle"), description: t("metaDescription") };
}

export default async function NearbyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations({ locale: locale as Locale, namespace: "Nearby" });

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:py-14">
      <header className="mb-8 flex flex-col items-center text-center">
        <p className="font-sans-jp text-xs tracking-[0.3em] text-bengara">
          NEARBY
        </p>
        <h1 className="mt-3 font-mincho text-3xl tracking-[0.1em] text-ink sm:text-4xl">
          {t("title")}
        </h1>
        <Hairline width={48} className="mt-4" />
        <p className="mt-5 max-w-2xl font-serif-jp text-sm leading-relaxed text-muted sm:text-base">
          {t("lead")}
        </p>
      </header>
      <NearbyMap />
    </div>
  );
}
