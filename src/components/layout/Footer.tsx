"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const FOOTER_LINKS = [
  { href: "/terms", key: "terms" },
  { href: "/privacy", key: "privacy" },
  {
    href: "https://docs.google.com/forms/d/e/1FAIpQLSdYI7QDiZJ_WlBFuVsc6DCb-1s0JUwy_NGfLeqnWO_EP76pIQ/viewform?usp=dialog",
    key: "contact",
    external: true,
  },
] as const;

export default function Footer() {
  const t = useTranslations("Footer");

  return (
    <footer className="border-t border-line px-6 py-5 pb-[calc(4.5rem+env(safe-area-inset-bottom))] font-sans-jp text-[10px] tracking-[0.1em] text-muted md:px-12 lg:pb-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} 抹茶と神社。</span>
        <nav className="flex items-center gap-3">
          {FOOTER_LINKS.map((link, i) => (
            <span key={link.href} className="flex items-center gap-3">
              {i > 0 && <span aria-hidden="true">・</span>}
              {"external" in link && link.external ? (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-ink"
                >
                  {t(link.key)}
                </a>
              ) : (
                <Link href={link.href} className="transition-colors hover:text-ink">
                  {t(link.key)}
                </Link>
              )}
            </span>
          ))}
        </nav>
      </div>
      <p className="mt-4 max-w-3xl leading-[1.9] text-muted/80">
        {t("disclaimer")}
      </p>
    </footer>
  );
}
