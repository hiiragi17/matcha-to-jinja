import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import { redirect } from "next/navigation";
import { localizePath } from "@/i18n/localize-path";
import Hairline from "@/components/brand/Hairline";
import Pagination from "@/components/common/Pagination";
import GreenteaList from "@/components/greentea/GreenteaList";
import GreenteaSearchForm from "@/components/greentea/GreenteaSearchForm";
import { getGenres, getGreenteas } from "@/lib/api";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: "Greenteas" });
  return { title: t("metaTitle"), description: t("metaDescription") };
}

type SearchParams = {
  q?: string;
  genre?: string | string[];
  page?: string;
};

// genre= はレコードの id（正の整数）のみを受け付ける。不正値・重複は除外する。
function normalizeIds(value: string | string[] | undefined): number[] {
  const values = value === undefined ? [] : Array.isArray(value) ? value : [value];
  return values
    .map((v) => Number(v))
    .filter(
      (n, i, arr) => Number.isInteger(n) && n > 0 && arr.indexOf(n) === i,
    );
}

function buildPreservedQuery(params: SearchParams): string {
  const search = new URLSearchParams();
  if (params.q) search.set("q", params.q);
  for (const id of normalizeIds(params.genre)) search.append("genre", String(id));
  return search.toString();
}

export default async function GreenteasPage({
  params: routeParams,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<SearchParams>;
}) {
  const { locale } = await routeParams;
  const sp = await searchParams;
  const page = Math.max(1, Number(sp.page) || 1);
  const genreIds = normalizeIds(sp.genre);

  const [{ greenteas, meta }, { genres }] = await Promise.all([
    getGreenteas({
      page,
      q: {
        name_cont: sp.q,
        greentea_genres_genre_id_eq_any: genreIds.length > 0 ? genreIds : undefined,
      },
    }, undefined, locale),
    getGenres(locale),
  ]);

  const t = await getTranslations({ locale: locale as Locale, namespace: "Greenteas" });
  const tList = await getTranslations({ locale: locale as Locale, namespace: "SpotList" });
  const preservedQuery = buildPreservedQuery(sp);

  // 範囲外の page= が指定された場合は最終ページへ寄せる（モック実装でも空配列を防ぐ）。
  // total_pages が 0 のときは redirect ループを防ぐためガードする。
  if (meta.total_pages > 0 && page > meta.total_pages) {
    const params = new URLSearchParams(preservedQuery);
    if (meta.total_pages > 1) params.set("page", String(meta.total_pages));
    const query = params.toString();
    redirect(localizePath(query ? `/greenteas?${query}` : "/greenteas", locale));
  }

  const selectedGenres = genres.filter((g) => genreIds.includes(g.id));

  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-12 md:px-12">
      <header className="flex flex-col items-center text-center">
        <p className="font-sans-jp text-[10px] font-medium tracking-[0.4em] text-olive">
          {t("eyebrow")}
        </p>
        <h1 className="mt-3 font-mincho text-3xl font-semibold tracking-[0.08em] text-ink">
          {t("title")}
        </h1>
        <Hairline width={40} className="mt-5" />
        <p className="mt-5 max-w-xl font-serif-jp text-sm leading-[2] text-muted">
          {t("lead")}
        </p>
      </header>

      <div className="mt-10">
        <GreenteaSearchForm genres={genres} />
      </div>

      <div className="mt-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-line-soft pb-3">
        <p className="font-mincho text-sm text-ink">
          {meta.total_count > 0 ? (
            <>
              {tList.rich("total", {
                count: meta.total_count,
                b: (chunks) => <span className="font-semibold">{chunks}</span>,
              })}
              {meta.total_pages > 1 && (
                <span className="ml-2 font-sans-jp text-xs text-muted">
                  {tList("page", {
                    current: meta.current_page,
                    total: meta.total_pages,
                  })}
                </span>
              )}
            </>
          ) : (
            tList("none")
          )}
        </p>
        {(sp.q || selectedGenres.length > 0) && (
          <p className="font-sans-jp text-xs tracking-[0.1em] text-muted">
            {sp.q && tList("keyword", { q: sp.q })}
            {sp.q && selectedGenres.length > 0 && " / "}
            {selectedGenres.length > 0 &&
              tList("genre", {
                names: selectedGenres.map((v) => v.name).join(tList("separator")),
              })}
          </p>
        )}
      </div>

      <div className="mt-6">
        <GreenteaList greenteas={greenteas} />
      </div>

      <div className="mt-10">
        <Pagination
          basePath="/greenteas"
          currentPage={meta.current_page}
          totalPages={meta.total_pages}
          preservedQuery={preservedQuery}
        />
      </div>
    </section>
  );
}
