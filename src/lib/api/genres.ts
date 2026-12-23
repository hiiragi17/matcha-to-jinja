import type { GenreListResponse } from "@/types";
import { apiClient, withLocale } from "./client";

export function getGenres(locale?: string): Promise<GenreListResponse> {
  return apiClient<GenreListResponse>(withLocale("/genres", locale));
}
