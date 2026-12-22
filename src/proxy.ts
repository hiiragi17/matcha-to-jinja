import createMiddleware from "next-intl/middleware";
import { routing } from "@/i18n/routing";

export default createMiddleware(routing);

export const config = {
  // API ルート・Next 内部・拡張子付きの静的ファイル（favicon.ico など）・
  // 拡張子の無いメタデータ画像（opengraph-image / twitter-image）には適用しない
  matcher:
    "/((?!api|trpc|_next|_vercel|opengraph-image|twitter-image|.*\\..*).*)",
};
