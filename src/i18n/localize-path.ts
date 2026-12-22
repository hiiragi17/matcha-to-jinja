import { routing } from "./routing";

// サーバー側の redirect や signIn の戻り先など、i18n の Link / useRouter を通らないパスに
// ロケール接頭辞を付ける。すでに接頭辞が付いている場合は二重に付けない。
export function localizePath(path: string, locale: string): string {
  const match = path.match(/^\/([^/?#]+)(.*)$/);
  const prefixed = match && (routing.locales as readonly string[]).includes(match[1]);
  const rest = prefixed ? match[2] : path;
  const bare = rest.startsWith("/") ? rest : `/${rest}`;
  const isKnown = (routing.locales as readonly string[]).includes(locale);
  if (!isKnown || locale === routing.defaultLocale) return bare;
  return bare === "/" || /^\/[?#]/.test(bare) ? `/${locale}${bare.slice(1)}` : `/${locale}${bare}`;
}
