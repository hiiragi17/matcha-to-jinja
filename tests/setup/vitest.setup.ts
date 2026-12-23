import "@testing-library/jest-dom/vitest";
import { afterAll, afterEach, beforeAll, vi } from "vitest";
import { server } from "../msw/server";

beforeAll(() => {
  server.listen({ onUnhandledRequest: "error" });
});

afterEach(() => {
  server.resetHandlers();
});

afterAll(() => {
  server.close();
});

// next-intl の Link / useRouter はロケールの Provider を必要とするため、単体テストでは
// Next.js 本体のものに置き換える（各テストの next/navigation のモックがそのまま効く）。
// ロケール接頭辞の付与は E2E で確認する。
vi.mock("@/i18n/navigation", async () => {
  const navigation = await import("next/navigation");
  const { default: Link } = await import("next/link");
  return {
    Link,
    useRouter: () => navigation.useRouter(),
    usePathname: () => navigation.usePathname(),
  };
});

// useTranslations / useLocale は Provider が必要なため、単体テストでは ja の文言で解決する。
vi.mock("next-intl", async (importOriginal) => {
  const actual = await importOriginal<typeof import("next-intl")>();
  const { default: messages } = await import("@/messages/ja.json");
  return {
    ...actual,
    useLocale: () => "ja",
    useTranslations: (namespace?: never) =>
      actual.createTranslator({
        locale: "ja",
        messages,
        namespace,
        // キー漏れはテストを失敗させる。
        onError: (error) => {
          throw error;
        },
      }),
  };
});

// サーバー側の翻訳も同じく ja の文言で解決する。
vi.mock("next-intl/server", async () => {
  const { createTranslator } = await vi.importActual<typeof import("next-intl")>("next-intl");
  const { default: messages } = await import("@/messages/ja.json");
  return {
    setRequestLocale: () => {},
    getTranslations: async ({ namespace }: { namespace?: never }) =>
      createTranslator({
        locale: "ja",
        messages,
        namespace,
        onError: (error) => {
          throw error;
        },
      }),
  };
});
