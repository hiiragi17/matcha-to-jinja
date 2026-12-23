import { expect, test } from "@playwright/test";

// 多言語化の基盤（next-intl の [locale] ルーティング）の確認。
// 文言の英語化は途中のため、文言を見るのは英語化済みの共通部分とトップのみ。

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
    // デスクトップのナビとボトムタブを別々に見る（画面幅で片方は非表示でも DOM には存在する）
    const regions = [
      {
        nav: page.locator("header > nav"),
        hrefs: ["/en", "/en/greenteas", "/en/temples", "/en/nearby"],
      },
      {
        nav: page.locator("nav[aria-label='Mobile navigation']"),
        hrefs: [
          "/en",
          "/en/greenteas",
          "/en/temples",
          "/en/nearby",
          "/en/auth/login",
        ],
      },
    ];
    for (const { nav, hrefs } of regions) {
      const current = nav.locator("a[aria-current='page']");
      await expect(current).toHaveCount(1);
      await expect(current).toHaveAttribute("href", "/en/greenteas");

      const links = nav.locator("a");
      await expect(links).toHaveCount(hrefs.length);
      for (const [index, href] of hrefs.entries()) {
        await expect(links.nth(index)).toHaveAttribute("href", href);
      }
    }
  });

  test("Accept-Language が英語なら、接頭辞の無い URL は /en になる", async ({
    browser,
  }) => {
    const context = await browser.newContext({ locale: "en-US" });
    const page = await context.newPage();
    await page.goto("/greenteas?page=1");
    await expect(page).toHaveURL(/\/en\/greenteas\?page=1$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await context.close();
  });

  test("切替で選んだ言語は、ブラウザの言語より優先して保たれる", async ({
    browser,
  }) => {
    const context = await browser.newContext({ locale: "en-US" });
    const page = await context.newPage();
    await page.goto("/greenteas");
    await page.getByRole("banner").getByRole("link", { name: "日本語" }).click();
    await expect(page).toHaveURL(/\/greenteas$/);
    await expect(page).not.toHaveURL(/\/en\//);

    await page.goto("/temples");
    await expect(page).not.toHaveURL(/\/en\//);
    await expect(page.locator("html")).toHaveAttribute("lang", "ja");
    const cookie = (await context.cookies()).find((c) => c.name === "NEXT_LOCALE");
    expect(cookie?.value).toBe("ja");
    expect(cookie?.expires).toBeGreaterThan(Date.now() / 1000 + 60 * 60 * 24 * 300);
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

test.describe("/en を保ったまま移動できる", () => {
  test("フッターと一覧のリンクが /en 付きになる", async ({ page }) => {
    await page.goto("/en");
    await expect(
      page.locator("footer").getByRole("link", { name: "Terms" }),
    ).toHaveAttribute("href", "/en/terms");
    await expect(
      page.locator("footer").getByRole("link", { name: "Privacy" }),
    ).toHaveAttribute("href", "/en/privacy");

    await page.goto("/en/greenteas");
    await expect(page.locator("main a[href^='/en/greenteas/']").first()).toBeVisible();
    await expect(page.locator("main a[href^='/greenteas']")).toHaveCount(0);
  });

  test("ログイン画面のリンクが /en 付きで、ログイン後も /en に戻る", async ({
    page,
  }) => {
    await page.goto("/en/auth/login?callbackUrl=%2Fgreenteas");
    await expect(
      page.locator("main").getByRole("link", { name: "Terms" }),
    ).toHaveAttribute("href", "/en/terms");

    await page.getByRole("button", { name: "Mock login" }).click();
    await expect(page).toHaveURL(/\/en\/greenteas$/);
  });
});

test.describe("言語の切替", () => {
  test("クエリを保ったまま ja と en を行き来でき、共通部分の文言が変わる", async ({
    page,
  }) => {
    await page.goto("/greenteas?page=1");
    const header = page.getByRole("banner");
    await header.getByRole("link", { name: "English" }).click();
    await expect(page).toHaveURL(/\/en\/greenteas\?page=1$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(header.getByRole("link", { name: "Log in" })).toBeVisible();
    await expect(header.getByRole("link", { name: /go to the top page/ })).toBeVisible();
    await expect(page.getByRole("contentinfo")).toContainText("unofficial fan site");

    await header.getByRole("link", { name: "日本語" }).click();
    await expect(page).toHaveURL(/\/greenteas\?page=1$/);
    await expect(page).not.toHaveURL(/\/en\//);
    await expect(page.locator("html")).toHaveAttribute("lang", "ja");
    await expect(header.getByRole("link", { name: "ログイン" })).toBeVisible();
  });

  test("/en のトップは英語になる", async ({ page }) => {
    await page.goto("/en");
    await expect(page.getByRole("link", { name: /Find matcha sweets/ })).toHaveAttribute(
      "href",
      "/en/greenteas",
    );
  });
});

test.describe("規約ページとメタデータ", () => {
  test("/en の利用規約・プライバシーは本文とタイトルが英語になる", async ({
    page,
  }) => {
    for (const [path, title] of [
      ["/en/terms", "Terms of Use"],
      ["/en/privacy", "Privacy Policy"],
    ]) {
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1, name: title })).toBeVisible();
      await expect(page).toHaveTitle(`${title} | Matcha to Jinja`);
      await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
    }
  });

  test("ja の利用規約は日本語のまま", async ({ page }) => {
    await page.goto("/terms");
    await expect(page.getByRole("heading", { level: 1, name: "利用規約" })).toBeVisible();
    await expect(page).toHaveTitle("利用規約 | 抹茶と神社。");
  });
});

test("/en のトップのタイトルに日本語のサイト名が混ざらない", async ({ page }) => {
  await page.goto("/en");
  await expect(page).toHaveTitle("Matcha to Jinja");
  for (const selector of ['meta[property="og:image:alt"]', 'meta[name="twitter:image:alt"]']) {
    await expect(page.locator(selector)).toHaveAttribute("content", "Matcha to Jinja");
  }
});
