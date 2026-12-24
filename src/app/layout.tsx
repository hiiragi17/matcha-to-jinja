import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { SITE_URL } from "@/lib/utils/siteUrl";

// メタデータは opengraph-image.tsx / twitter-image.tsx と同じセグメント（ここ）に置く。
// 子レイアウトで openGraph / twitter を定義すると親の画像が引き継がれず、og:image が消える。
const SITE_DESCRIPTION =
  "京都の抹茶スイーツ店と神社仏閣を、近さでつなぐ非公式ガイド。お店のそばの神社、神社のそばの甘味処を見つけられます。";

export const metadata: Metadata = {
  title: {
    default: "抹茶と神社。",
    template: "%s | 抹茶と神社。",
  },
  description: SITE_DESCRIPTION,
  metadataBase: SITE_URL,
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

export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
