import type { NearbyResponse } from "@/types";
import { apiClient, buildQuery, withLocale } from "./client";

export type NearbySearchParams = {
  lat: number;
  lng: number;
  radius?: number;
};

export function getNearby(
  params: NearbySearchParams,
  locale?: string,
): Promise<NearbyResponse> {
  return apiClient<NearbyResponse>(
    withLocale(`/nearby${buildQuery(params)}`, locale),
  );
}
