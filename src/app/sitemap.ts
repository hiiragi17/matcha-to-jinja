import type { MetadataRoute } from "next";
import { localizePath } from "@/i18n/localize-path";
import { routing } from "@/i18n/routing";
import { getGreenteas, getTemples } from "@/lib/api";
import { SITE_URL } from "@/lib/utils/siteUrl";

// スポットの追加は日に何度も起きないので、作り直しは 1 時間に 1 回まで。
export const revalidate = 3600;

// API の per_page の上限。
const PER_PAGE = 100;

// API が応答を返さないままでもビルドが止まらないようにする期限（全ページの取得の合計）。
// Next.js の静的生成のタイムアウト（60 秒）より短くする。
const SPOT_FETCH_TIMEOUT_MS = 45_000;

// ログインが要る画面・管理画面は載せない。
const STATIC_PATHS = ["/", "/greenteas", "/temples", "/nearby", "/terms", "/privacy"];

type ListPage = { ids: number[]; totalPages: number };

async function fetchAllIds(fetchPage: (page: number) => Promise<ListPage>): Promise<number[]> {
  const first = await fetchPage(1);
  const ids = [...first.ids];
  for (let page = 2; page <= first.totalPages; page++) {
    ids.push(...(await fetchPage(page)).ids);
  }
  return ids;
}

async function spotPaths(): Promise<string[]> {
  const signal = AbortSignal.timeout(SPOT_FETCH_TIMEOUT_MS);
  try {
    const greenteas = await fetchAllIds(async (page) => {
      const res = await getGreenteas({ page, per_page: PER_PAGE }, undefined, undefined, signal);
      return { ids: res.greenteas.map((s) => s.id), totalPages: res.meta.total_pages };
    });
    const temples = await fetchAllIds(async (page) => {
      const res = await getTemples({ page, per_page: PER_PAGE }, undefined, undefined, signal);
      return { ids: res.temples.map((s) => s.id), totalPages: res.meta.total_pages };
    });
    return [...greenteas.map((id) => `/greenteas/${id}`), ...temples.map((id) => `/temples/${id}`)];
  } catch (error) {
    // API が応答しなくてもビルドは止めず、固定ページだけを返す。
    console.error("sitemap: failed to fetch spots", error);
    return [];
  }
}

const absoluteUrl = (path: string, locale: string) =>
  new URL(localizePath(path, locale), SITE_URL).toString();

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = [...STATIC_PATHS, ...(await spotPaths())];
  return paths.flatMap((path) => {
    const languages = Object.fromEntries(
      routing.locales.map((locale) => [locale, absoluteUrl(path, locale)]),
    );
    return routing.locales.map((locale) => ({
      url: absoluteUrl(path, locale),
      alternates: { languages },
    }));
  });
}
