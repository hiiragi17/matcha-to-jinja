import type { AdminTemple, Temple, TempleInput } from "@/types";
import { apiClient } from "../client";

type TempleResponse = { temple: Temple };

// 編集フォームの初期値。公開の詳細には英語の列が無く、それを初期値にすると
// 保存で英語の値を空にしてしまうため、編集では必ずこちらを使う。
export function getAdminTemple(
  id: number,
  authToken: string,
): Promise<{ temple: AdminTemple }> {
  return apiClient<{ temple: AdminTemple }>(`/admin/temples/${id}`, { authToken });
}

export function createTemple(
  input: TempleInput,
  authToken: string,
): Promise<TempleResponse> {
  return apiClient<TempleResponse>("/admin/temples", {
    method: "POST",
    body: JSON.stringify(input),
    authToken,
  });
}

export function updateTemple(
  id: number,
  input: Partial<TempleInput>,
  authToken: string,
): Promise<TempleResponse> {
  return apiClient<TempleResponse>(`/admin/temples/${id}`, {
    method: "PATCH",
    body: JSON.stringify(input),
    authToken,
  });
}

export function deleteTemple(id: number, authToken: string): Promise<void> {
  return apiClient<void>(`/admin/temples/${id}`, {
    method: "DELETE",
    authToken,
  });
}
