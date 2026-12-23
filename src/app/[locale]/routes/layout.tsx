import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import type { ReactNode } from "react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: "Routes" });
  return { title: t("metaTitle"), description: t("metaDescription") };
}

export default function RoutesLayout({ children }: { children: ReactNode }) {
  return children;
}
