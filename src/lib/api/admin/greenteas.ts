import type { AdminGreentea, Greentea, GreenteaInput } from "@/types";
import { apiClient } from "../client";

type GreenteaResponse = { greentea: Greentea };

// 編集フォームの初期値。公開の詳細には英語の列が無く、それを初期値にすると
// 保存で英語の値を空にしてしまうため、編集では必ずこちらを使う。
export function getAdminGreentea(
  id: number,
  authToken: string,
): Promise<{ greentea: AdminGreentea }> {
  return apiClient<{ greentea: AdminGreentea }>(`/admin/greenteas/${id}`, { authToken });
}

export function createGreentea(
  input: GreenteaInput,
  authToken: string,
): Promise<GreenteaResponse> {
  return apiClient<GreenteaResponse>("/admin/greenteas", {
    method: "POST",
    body: JSON.stringify(input),
    authToken,
  });
}

export function updateGreentea(
  id: number,
  input: Partial<GreenteaInput>,
  authToken: string,
): Promise<GreenteaResponse> {
  return apiClient<GreenteaResponse>(`/admin/greenteas/${id}`, {
    method: "PATCH",
    body: JSON.stringify(input),
    authToken,
  });
}

export function deleteGreentea(id: number, authToken: string): Promise<void> {
  return apiClient<void>(`/admin/greenteas/${id}`, {
    method: "DELETE",
    authToken,
  });
}
