import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import SiteDocument from "@/components/layout/SiteDocument";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// ja はルート（app/layout.tsx）のメタデータをそのまま使い、ほかの言語だけ上書きする。
// openGraph / twitter を定義すると親の画像が落ちるため、parent の解決済み画像を引き継ぐ。
export async function generateMetadata(
  { params }: { params: Promise<{ locale: string }> },
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale) || locale === routing.defaultLocale) {
    return {};
  }
  const t = await getTranslations({ locale, namespace: "Meta" });
  const siteName = t("siteName");
  const description = t("description");
  const resolved = await parent;
  // 画像はルートのものを使い回すが、alt はルート側が日本語なので差し替える。
  const withAlt = (images: Array<string | { url: string | URL }> | undefined) =>
    (images ?? []).map((image) =>
      typeof image === "string" ? { url: image, alt: siteName } : { ...image, alt: siteName },
    );

  return {
    // absolute にしないと、ルートの template が付いて日本語のサイト名が混ざる。
    title: { absolute: siteName, template: `%s | ${siteName}` },
    description,
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName,
      title: siteName,
      description,
      images: withAlt(resolved.openGraph?.images),
    },
    twitter: {
      card: "summary_large_image",
      title: siteName,
      description,
      images: withAlt(resolved.twitter?.images),
    },
    appleWebApp: { title: siteName },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  // 静的レンダリング（トップ・利用規約など）を保つため、ロケールを明示する
  setRequestLocale(locale);

  const messages = (await import(`@/messages/${locale}.json`)).default;

  return (
    <SiteDocument locale={locale} messages={messages}>
      {children}
    </SiteDocument>
  );
}
