import { setRequestLocale } from "next-intl/server";
import NotFoundContent from "@/components/common/NotFoundContent";
import SiteDocument from "@/components/layout/SiteDocument";
import { routing } from "@/i18n/routing";
import messages from "@/messages/ja.json";

// どのルートにも一致しない URL（例: /foo）用。ここは [locale]/layout.tsx の外なので
// <html> から自前で描画する必要がある。
//
// このファイルは全ルートに付随して配信されるため、リクエストヘッダー（getLocale など）を
// 読むと全ページが動的レンダリングになる。未一致 URL ではロケールを特定できないので
// 既定ロケール固定で描画する。
export default function RootNotFound() {
  // next-intl が設定の取得でリクエストヘッダーを読まないよう、ロケールを明示しておく
  setRequestLocale(routing.defaultLocale);

  return (
    <SiteDocument locale={routing.defaultLocale} messages={messages}>
      <NotFoundContent />
    </SiteDocument>
  );
}
