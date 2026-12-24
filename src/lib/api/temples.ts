import type { TempleDetailResponse, TempleListResponse } from "@/types";
import { apiClient, buildQuery, withLocale } from "./client";

export type TempleSearchParams = {
  page?: number;
  per_page?: number;
  q?: {
    name_cont?: string;
    // 複数エリア選択（OR検索）。Rails 側の Ransack allowlist が受け付ける
    // 複数値述語キー（`_eq_any`）を使う。単一選択でも要素数 1 の配列で渡す。
    temple_areas_area_id_eq_any?: number[];
  };
};

export function getTemples(
  params?: TempleSearchParams,
  authToken?: string,
  locale?: string,
  signal?: AbortSignal,
): Promise<TempleListResponse> {
  return apiClient<TempleListResponse>(withLocale(`/temples${buildQuery(params)}`, locale), {
    authToken,
    signal,
  });
}

export function getTemple(
  id: number | string,
  authToken?: string,
  locale?: string,
): Promise<TempleDetailResponse> {
  return apiClient<TempleDetailResponse>(withLocale(`/temples/${id}`, locale), { authToken });
}
