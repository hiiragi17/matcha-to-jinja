import { Analytics } from "@vercel/analytics/next";
import { Shippori_Mincho, Noto_Serif_JP, Noto_Sans_JP } from "next/font/google";
import { NextIntlClientProvider, type Messages } from "next-intl";
import type { ReactNode } from "react";
import "@/app/globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BottomTabBar from "@/components/layout/BottomTabBar";
import AuthProvider from "@/components/auth/AuthProvider";
import type { Locale } from "@/i18n/routing";

const shipporiMincho = Shippori_Mincho({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-shippori-mincho",
});

const notoSerifJP = Noto_Serif_JP({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-noto-serif-jp",
});

const notoSansJP = Noto_Sans_JP({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-noto-sans-jp",
});

// <html> から Header / Footer までのサイト共通の枠。
// [locale]/layout.tsx と、どのルートにも一致しない URL 用の app/not-found.tsx の両方で使う。
//
// locale / messages は呼び出し側が明示する。NextIntlClientProvider に任せると、
// クライアント側（Link・usePathname）のロケールが URL と食い違い /en/ でも ja になる。
// 明示すればリクエストヘッダーも読まないので、静的レンダリングも妨げない。
export default function SiteDocument({
  locale,
  messages,
  children,
}: {
  locale: Locale;
  messages: Messages;
  children: ReactNode;
}) {
  return (
    <html
      lang={locale}
      data-theme="matcha"
      className={`${shipporiMincho.variable} ${notoSerifJP.variable} ${notoSansJP.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-washi font-serif-jp text-ink">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <AuthProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <BottomTabBar />
          </AuthProvider>
        </NextIntlClientProvider>
        <Analytics />
      </body>
    </html>
  );
}
