import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import LegalPage from "@/components/legal/LegalPage";
import { TERMS } from "@/content/legal";
import type { Locale } from "@/i18n/routing";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const { title, description } = TERMS[locale as Locale];
  return { title, description };
}

export default async function TermsPage({ params }: Readonly<Props>) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  return <LegalPage document={TERMS[locale as Locale]} />;
}
