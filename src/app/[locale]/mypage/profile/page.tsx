import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { HiArrowLeft } from "react-icons/hi2";
import Hairline from "@/components/brand/Hairline";
import ProfileEditForm from "@/components/auth/ProfileEditForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: "MyPage" });
  return { title: t("profile") };
}

export default async function ProfileEditPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations({ locale: locale as Locale, namespace: "MyPage" });

  return (
    <section className="mx-auto w-full max-w-2xl px-6 py-16">
      <div className="mb-6">
        <Link
          href="/mypage"
          className="inline-flex items-center gap-2 font-sans-jp text-xs tracking-[0.15em] text-olive transition-colors hover:text-olive-dark"
        >
          <HiArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          {t("back")}
        </Link>
      </div>

      <p className="font-sans-jp text-[10px] font-medium tracking-[0.4em] text-olive">
        {t("profileEyebrow")}
      </p>
      <h1 className="mt-3 font-mincho text-3xl font-semibold tracking-[0.05em] text-ink">
        {t("profile")}
      </h1>
      <Hairline width={40} className="mt-5" />

      <div className="mt-10">
        <ProfileEditForm />
      </div>
    </section>
  );
}
