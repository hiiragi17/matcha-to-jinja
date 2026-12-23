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

// useLocale は NextIntlClientProvider を必要とするため、単体テストでは既定の ja にする。
vi.mock("next-intl", async (importOriginal) => ({
  ...(await importOriginal<typeof import("next-intl")>()),
  useLocale: () => "ja",
}));
