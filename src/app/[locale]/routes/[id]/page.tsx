import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import RouteDetailView from "@/components/route/RouteDetailView";

// コース名は認証必須（JWT）でクライアント取得のため、サーバー側では固定の
// フォールバックタイトルを設定する（new / edit と同様にタブ・SEO 文脈を揃える）。
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: "Routes" });
  return { title: t("detail") };
}

type RouteParams = { locale: string; id: string };

export default async function RouteDetailPage({
  params,
}: {
  params: Promise<RouteParams>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations({ locale: locale as Locale, namespace: "Routes" });

  return (
    <section className="mx-auto w-full max-w-4xl px-6 py-16">
      <div className="mb-6">
        <Link
          href="/routes"
          className="font-sans-jp text-xs tracking-[0.15em] text-olive transition-colors hover:text-olive-dark"
        >
          {t("backToList")}
        </Link>
      </div>
      <RouteDetailView id={id} />
    </section>
  );
}
