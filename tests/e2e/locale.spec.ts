import { expect, test } from "@playwright/test";

// 多言語化の基盤（next-intl の [locale] ルーティング）の確認。
// 文言の英語化はまだ行っていないため、見るのは URL・<html lang>・404 のみ。

test.describe("ロケールのルーティング", () => {
  test("ja は接頭辞なしの既存 URL で、<html lang> が ja になる", async ({
    page,
  }) => {
    await page.goto("/greenteas");
    await expect(page.locator("html")).toHaveAttribute("lang", "ja");
    await expect(page).toHaveURL(/\/greenteas$/);
  });

  test("/en/ 配下は <html lang> が en になる", async ({ page }) => {
    await page.goto("/en/greenteas");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page).toHaveURL(/\/en\/greenteas$/);
  });

  test("/en/ 配下でもナビの現在ページ表示が効き、リンクは /en 付きになる", async ({
    page,
  }) => {
    await page.goto("/en/greenteas");
    // デスクトップのナビとボトムタブの両方に付く（どちらかが非表示でも DOM には存在する）
    const current = page.locator("a[aria-current='page']");
    await expect(current.first()).toHaveAttribute("href", "/en/greenteas");
    for (const link of await current.all()) {
      await expect(link).toHaveAttribute("href", "/en/greenteas");
    }
  });

  test("Accept-Language が英語でも、自動では /en に飛ばさない", async ({
    browser,
  }) => {
    const context = await browser.newContext({ locale: "en-US" });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "ja");
    await context.close();
  });

  test("存在しない URL は 404 の画面（ヘッダー付き）になる", async ({
    page,
  }) => {
    const response = await page.goto("/no-such-page");
    expect(response?.status()).toBe(404);
    await expect(
      page.getByRole("heading", { level: 1, name: "お探しのページは見つかりませんでした" }),
    ).toBeVisible();
    await expect(page.getByRole("banner")).toBeVisible();
  });

  test("OGP 画像と manifest はロケールの書き換えを受けずに配信される", async ({
    request,
  }) => {
    for (const path of ["/opengraph-image", "/twitter-image", "/manifest.webmanifest"]) {
      const response = await request.get(path);
      expect(response.status(), path).toBe(200);
    }
  });
});
