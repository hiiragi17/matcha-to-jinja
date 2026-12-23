import { ApiError } from "./error";
import { mockClient } from "./mock";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === "true";

export { ApiError } from "./error";

export type ApiClientOptions = RequestInit & {
  // Rails 発行の JWT。指定時は `Authorization: Bearer <token>` を付与する。
  // mock モードでもユーザー識別に使う（"mock:<id>" 形式）。
  authToken?: string;
};

export async function apiClient<T>(
  endpoint: string,
  options?: ApiClientOptions,
): Promise<T> {
  const { authToken, ...init } = options ?? {};
  const method = (init.method ?? "GET").toUpperCase();

  // Headers インスタンスや [key, value][] で渡されても欠落しないようマージする。
  const headers = new Headers(init.headers);
  // GET/DELETE はボディを持たないため Content-Type を付けない。
  // 付けると一部サーバー/プロキシで CORS preflight が増えたり、Rails が
  // 406 Not Acceptable を返すケースがある。
  const hasBody = method !== "GET" && method !== "DELETE";
  if (hasBody && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  if (authToken && !headers.has("Authorization")) {
    headers.set("Authorization", `Bearer ${authToken}`);
  }

  if (USE_MOCK) {
    return mockClient<T>(endpoint, { ...init, headers });
  }

  const res = await fetch(`${API_BASE_URL}/api/v1${endpoint}`, {
    ...init,
    headers,
  });

  if (!res.ok) {
    let data: unknown = null;
    try {
      data = await res.json();
    } catch {
      // レスポンスボディが空/非JSONのケースは status のみで判断する
    }
    throw new ApiError(res.status, data);
  }

  // DELETE 等の成功時は 204 No Content / Content-Length: 0 が返るのが通常で、
  // 空ボディに対して res.json() は SyntaxError を投げる。
  // 楽観的更新のロールバック誤発火を避けるため、ボディが空なら undefined を返す。
  if (res.status === 204 || res.headers.get("Content-Length") === "0") {
    return undefined as T;
  }
  const text = await res.text();
  if (text.length === 0) {
    return undefined as T;
  }
  return JSON.parse(text) as T;
}

// Rails の `?locale=` を付ける。既定の ja では付けず、従来と同じ URL にする。
// ロケールは呼び出し側が明示する。管理画面は日本語の生の値を編集するため渡さない
// （渡すと英語の値がフォームに入り、保存で日本語の列を上書きしてしまう）。
export function withLocale(endpoint: string, locale?: string): string {
  if (locale !== "en") return endpoint;
  return `${endpoint}${endpoint.includes("?") ? "&" : "?"}locale=${locale}`;
}

// Ransack 形式（q[name_cont] 等）を含むクエリ文字列を組み立てる。
// ネストしたオブジェクトは `key[nestedKey]` 形式に展開する。
// 配列値は `key[]=v1&key[]=v2` 形式に展開する（Ransack の `_in` / `_eq_any` 等の複数値述語向け）。
export function buildQuery(params?: Record<string, unknown>): string {
  if (!params) return "";

  const search = new URLSearchParams();

  const append = (key: string, value: unknown) => {
    if (value === undefined || value === null || value === "") return;
    if (Array.isArray(value)) {
      for (const item of value) {
        if (item === undefined || item === null || item === "") continue;
        search.append(`${key}[]`, String(item));
      }
      return;
    }
    search.append(key, String(value));
  };

  for (const [key, value] of Object.entries(params)) {
    if (value !== null && typeof value === "object" && !Array.isArray(value)) {
      for (const [nestedKey, nestedValue] of Object.entries(value)) {
        append(`${key}[${nestedKey}]`, nestedValue);
      }
    } else {
      append(key, value);
    }
  }

  const query = search.toString();
  return query ? `?${query}` : "";
}
