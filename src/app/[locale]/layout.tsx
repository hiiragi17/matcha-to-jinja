import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import SiteDocument from "@/components/layout/SiteDocument";

const DEFAULT_SITE_URL = "https://matcha-to-jinja.vercel.app";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? DEFAULT_SITE_URL;
const METADATA_BASE = (() => {
  try {
    return new URL(SITE_URL);
  } catch {
    return new URL(DEFAULT_SITE_URL);
  }
})();

const SITE_DESCRIPTION =
  "京都の抹茶スイーツ店と神社仏閣を、近さでつなぐ非公式ガイド。お店のそばの神社、神社のそばの甘味処を見つけられます。";

export const metadata: Metadata = {
  title: {
    default: "抹茶と神社。",
    template: "%s | 抹茶と神社。",
  },
  description: SITE_DESCRIPTION,
  metadataBase: METADATA_BASE,
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: "抹茶と神社。",
    title: "抹茶と神社。",
    description: SITE_DESCRIPTION,
    // 画像は src/app/opengraph-image.tsx（ファイル規約）で自動付与される
  },
  twitter: {
    card: "summary_large_image",
    title: "抹茶と神社。",
    description: SITE_DESCRIPTION,
    // 画像は src/app/twitter-image.tsx（ファイル規約）で自動付与される
  },
  appleWebApp: {
    title: "抹茶と神社。",
    // アイコンは src/app/apple-icon.png（ファイル規約）で自動付与される
  },
  // manifest, favicon, apple-touch-icon は src/app/manifest.ts, favicon.ico, apple-icon.png（ファイル規約）で自動付与される
};

export const viewport: Viewport = {
  themeColor: "#fbf6e5",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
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

  return <SiteDocument locale={locale}>{children}</SiteDocument>;
}
