import { expect, test } from "@playwright/test";

test.use({
  locale: "fr-FR",
  channel: "chromium",
  launchOptions: { ignoreDefaultArgs: ["--disable-back-forward-cache"] },
});

test("a page restored by Back follows a choice made on a later page", async ({
  page,
}) => {
  const banner = page.getByRole("complementary", { name: "Langue" });
  await page.goto("/legal/");
  await expect(banner).toBeVisible();
  await page.evaluate(() => {
    document.documentElement.dataset.restoredFromCache = "";
  });

  await page.goto("/credits/");
  await banner.getByRole("button", { name: "Fermer" }).click();
  await page.goBack({ waitUntil: "commit" });

  await expect(page).toHaveURL("/legal/");
  await expect(page.locator("html")).toHaveAttribute(
    "data-restored-from-cache",
  );
  await expect(banner).toBeHidden();
});
