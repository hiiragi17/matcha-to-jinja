import { expect, test } from "@playwright/test";

// ログイン・マイページ・お気に入り・口コミの文言がロケールに追従することの確認。
test("/en でログインからマイページ、口コミ欄まで英語になる", async ({ page }) => {
  await page.goto("/en/auth/login?callbackUrl=%2Fmypage");
  await expect(page).toHaveTitle(/Log in/);
  await expect(page.getByRole("heading", { level: 1, name: "Log in" })).toBeVisible();
  // ハイドレーション前に押すとログインが通らないため、読み込みの完了を待つ。
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: "Mock login" }).click();

  await expect(page).toHaveURL(/\/en\/mypage$/);
  // ログイン後の戻り先はホスト名が localhost になりうるため、baseURL で開き直してセッションを使う。
  await page.goto("/en/mypage");
  await expect(page.getByRole("heading", { level: 1, name: /^Hello,/ })).toBeVisible();
  await page.getByRole("link", { name: /Favorite matcha shops/ }).click();
  await expect(page.getByRole("link", { name: "Back to My page" })).toBeVisible();

  await page.goto("/en/greenteas");
  await page.locator("main a[href^='/en/greenteas/']").first().click();
  await expect(page.getByText("WRITE A REVIEW")).toBeVisible();
  await expect(
    page.getByRole("button", { name: /(Add to|Remove from) favorites/ }),
  ).toBeVisible();
});

test("/en の 404 は英語になる", async ({ page }) => {
  await page.goto("/en/greenteas/999999");
  await expect(
    page.getByRole("heading", { level: 1, name: "We could not find that page" }),
  ).toBeVisible();
});

test("/en の存在しない URL も英語の 404 になる", async ({ page }) => {
  const response = await page.goto("/en/no-such-page");
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { level: 1, name: "We could not find that page" }),
  ).toBeVisible();
});
