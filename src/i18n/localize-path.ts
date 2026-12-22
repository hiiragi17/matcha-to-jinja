import { routing } from "./routing";

// サーバー側の redirect や signIn の戻り先など、i18n の Link / useRouter を通らないパスに
// ロケール接頭辞を付ける。すでに接頭辞が付いている場合は二重に付けない。
export function localizePath(path: string, locale: string): string {
  // URL の解釈ではタブ・改行は無視され、パス部分の "\\" は "/" と同じになる。
  // クエリとハッシュの "\\" は値なので置き換えない。
  const normalized = path.replace(/[\t\n\r]/g, "").replace(/^[^?#]*/, (p) => p.replace(/\\/g, "/"));
  const match = normalized.match(/^\/([^/?#]+)(.*)$/);
  const prefixed = match && (routing.locales as readonly string[]).includes(match[1]);
  const rest = prefixed ? match[2] : normalized;
  // 接頭辞を外した結果が "//host" になると別サイトへの URL になるため、先頭の "/" は 1 つにする。
  const bare = `/${rest.replace(/^\/+/, "")}`;
  const isKnown = (routing.locales as readonly string[]).includes(locale);
  if (!isKnown || locale === routing.defaultLocale) return bare;
  return bare === "/" || /^\/[?#]/.test(bare) ? `/${locale}${bare.slice(1)}` : `/${locale}${bare}`;
}
