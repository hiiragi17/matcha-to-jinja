import type { AreaListResponse } from "@/types";
import { apiClient, withLocale } from "./client";

export function getAreas(locale?: string): Promise<AreaListResponse> {
  return apiClient<AreaListResponse>(withLocale("/areas", locale));
}
