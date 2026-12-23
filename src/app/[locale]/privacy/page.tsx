import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import LegalPage from "@/components/legal/LegalPage";
import { PRIVACY } from "@/content/legal";
import type { Locale } from "@/i18n/routing";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const { title, description } = PRIVACY[locale as Locale];
  return { title, description };
}

export default async function PrivacyPage({ params }: Readonly<Props>) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  return <LegalPage document={PRIVACY[locale as Locale]} />;
}
