import { expect, test } from "@playwright/test";

// モデルコースの文言がロケールに追従することの確認。
test("/en のモデルコースは未ログインでも英語になる", async ({ page }) => {
  await page.goto("/en/routes");
  await expect(page).toHaveTitle(/Model courses/);
  await expect(page.getByRole("heading", { level: 1, name: "My model courses" })).toBeVisible();
  await expect(page.getByText("Log in to view and create model courses.")).toBeVisible();

  await page.goto("/en/routes/new");
  await expect(page).toHaveTitle(/Create a course/);
  await expect(page.getByText("Log in to create a model course.")).toBeVisible();
});

test("/en のコース作成フォームは英語になる", async ({ page }) => {
  await page.goto("/en/auth/login?callbackUrl=%2Froutes%2Fnew");
  // ハイドレーション前に押すとログインが通らないため、読み込みの完了を待つ。
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: "Mock login" }).click();
  await expect(page).toHaveURL(/\/en\/routes\/new$/);
  // ログイン後の戻り先はホスト名が localhost になりうるため、baseURL で開き直してセッションを使う。
  await page.goto("/en/routes/new");

  await expect(page.getByLabel("COURSE NAME *")).toBeVisible();
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: "Create a course" }).click();
  await expect(page.getByRole("alert").filter({ hasText: "Course name is required" })).toBeVisible();
});
