import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { ReactNode } from "react";
import Logo from "@/components/brand/Logo";
import Hairline from "@/components/brand/Hairline";
import { ChawanIcon, ToriiIcon } from "@/components/brand/icons";
import { PatternBackground } from "@/components/brand/patterns";
import type { Locale } from "@/i18n/routing";

type ActionRowProps = {
  href: string;
  icon: ReactNode;
  bgClass: string;
  label: string;
  hint: string;
};

function ActionRow({ href, icon, bgClass, label, hint }: ActionRowProps) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-4 px-[22px] py-4 text-paper transition-colors ${bgClass}`}
    >
      <span className="flex w-9 items-center justify-center">{icon}</span>
      <span className="flex-1">
        <span className="block font-mincho text-[17px] font-semibold tracking-[0.08em]">
          {label}
        </span>
        <span className="mt-0.5 block font-sans-jp text-[9px] tracking-[0.3em] opacity-70">
          {hint}
        </span>
      </span>
      <span className="font-mincho text-[18px]" aria-hidden="true">
        →
      </span>
    </Link>
  );
}

export default async function Home({
  params,
}: Readonly<{ params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations({ locale: locale as Locale, namespace: "Home" });

  return (
    <section className="relative flex min-h-[78vh] flex-col items-center justify-center overflow-hidden px-6 py-16">
      <PatternBackground id="home-asanoha" color="#706020" opacity={0.16} size={56} />

      <div className="relative flex flex-col items-center gap-7">
        {/* ロゴ裏だけ格子柄を透けさせないよう、淡いグラデーションでふわっと打ち消す。 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[150px] h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2"
          style={{
            background:
              "radial-gradient(circle, #f1e9cf 55%, rgba(241,233,207,0) 100%)",
          }}
        />
        <Logo variant="full" size={300} priority className="relative z-10" />

        <p className="text-center font-mincho text-[17px] leading-[2] text-ink">
          {t.rich("lead", { br: () => <br /> })}
        </p>

        <Hairline width={50} className="mt-2" />

        <div className="mt-2 flex w-full max-w-[380px] flex-col gap-2.5">
          <ActionRow
            href="/greenteas"
            icon={<ChawanIcon size={22} color="#fbf6e5" />}
            bgClass="bg-matcha hover:bg-matcha-dark"
            label={t("greenteas")}
            hint="MATCHA SWEETS"
          />
          <ActionRow
            href="/temples"
            icon={<ToriiIcon size={22} color="#fbf6e5" />}
            bgClass="bg-bengara hover:bg-bengara-dark"
            label={t("temples")}
            hint="SHRINES & TEMPLES"
          />
          <ActionRow
            href="/nearby"
            icon={
              <span className="font-mincho text-[18px] text-paper" aria-hidden="true">
                ⊕
              </span>
            }
            bgClass="bg-olive hover:bg-olive-dark"
            label={t("nearby")}
            hint="NEARBY · CURRENT LOCATION"
          />
        </div>
      </div>
    </section>
  );
}
