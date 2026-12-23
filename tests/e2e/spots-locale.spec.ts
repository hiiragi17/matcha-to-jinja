import { expect, test } from "@playwright/test";

// 一覧・詳細・現在地検索の文言がロケールに追従することの確認。
test.describe("一覧・詳細・現在地の英語表示", () => {
  test("抹茶店の一覧と詳細が英語になり、ja は日本語のまま", async ({ page }) => {
    await page.goto("/en/greenteas");
    await expect(page).toHaveTitle(/Matcha shops/);
    await expect(
      page.getByRole("heading", { level: 1, name: "Find matcha shops" }),
    ).toBeVisible();
    await expect(page.getByRole("button", { name: "Search" })).toBeVisible();

    await page.locator("main a[href^='/en/greenteas/']").first().click();
    await expect(page.getByRole("link", { name: "Back to matcha shops" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Shop information" })).toBeVisible();

    // /en を見た後は Cookie で英語が保たれるので、ja へは言語切替で戻る。
    await page.goto("/en/greenteas");
    await page.getByRole("banner").getByRole("link", { name: "日本語" }).click();
    await expect(
      page.getByRole("heading", { level: 1, name: "抹茶店をさがす" }),
    ).toBeVisible();
    await expect(page.getByRole("button", { name: "検索" })).toBeVisible();
  });

  test("神社仏閣の一覧と現在地検索が英語になる", async ({ page }) => {
    await page.goto("/en/temples");
    await expect(
      page.getByRole("heading", { level: 1, name: "Find shrines and temples" }),
    ).toBeVisible();
    await expect(page.locator("main").getByText("Address").first()).toBeVisible();

    await page.goto("/en/nearby");
    await expect(
      page.getByRole("heading", { level: 1, name: "Find spots near you" }),
    ).toBeVisible();
  });
});
