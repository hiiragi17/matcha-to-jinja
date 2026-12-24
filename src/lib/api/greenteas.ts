import type { GreenteaDetailResponse, GreenteaListResponse } from "@/types";
import { apiClient, buildQuery, withLocale } from "./client";

export type GreenteaSearchParams = {
  page?: number;
  per_page?: number;
  q?: {
    name_cont?: string;
    // 複数ジャンル選択（OR検索）。Rails 側の Ransack allowlist が受け付ける
    // 複数値述語キー（`_eq_any`）を使う。単一選択でも要素数 1 の配列で渡す。
    greentea_genres_genre_id_eq_any?: number[];
  };
};

// authToken を渡すと liked_by_current_user / 口コミの owned_by_current_user が反映される。
// 未指定（未ログイン or 公開ページ）でも公開情報は取得できる。
export function getGreenteas(
  params?: GreenteaSearchParams,
  authToken?: string,
  locale?: string,
  signal?: AbortSignal,
): Promise<GreenteaListResponse> {
  return apiClient<GreenteaListResponse>(withLocale(`/greenteas${buildQuery(params)}`, locale), {
    authToken,
    signal,
  });
}

export function getGreentea(
  id: number | string,
  authToken?: string,
  locale?: string,
): Promise<GreenteaDetailResponse> {
  return apiClient<GreenteaDetailResponse>(withLocale(`/greenteas/${id}`, locale), { authToken });
}
