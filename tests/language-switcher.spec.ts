import { expect, test, type Page } from "@playwright/test";

const desktop = { width: 1280, height: 800 };
const mobile = { width: 375, height: 700 };

const languageLinks = (page: Page) =>
  page.getByRole("navigation", { name: /^(Language|Langue)$/ });

const openMenuOnMobile = async (page: Page, viewport: typeof desktop) => {
  if (viewport === mobile) {
    await page.getByRole("button", { name: "Menu" }).click();
  }
};

for (const javaScriptEnabled of [true, false]) {
  for (const [device, viewport] of Object.entries({ desktop, mobile })) {
    test.describe(`language switcher (${device}, JavaScript ${javaScriptEnabled ? "on" : "off"})`, () => {
      test.use({ javaScriptEnabled, viewport });

      test("leads to the same page in the other language and back", async ({
        page,
      }) => {
        await page.goto("/legal/");
        await openMenuOnMobile(page, viewport);
        await expect(
          languageLinks(page).getByRole("link", { name: "EN" }),
        ).toHaveAttribute("aria-current", "page");
        await languageLinks(page).getByRole("link", { name: "FR" }).click();

        await expect(page).toHaveURL("/fr/mentions-legales/");
        await openMenuOnMobile(page, viewport);
        await expect(
          languageLinks(page).getByRole("link", { name: "FR" }),
        ).toHaveAttribute("aria-current", "page");
        await languageLinks(page).getByRole("link", { name: "EN" }).click();

        await expect(page).toHaveURL("/legal/");
      });
    });
  }
}

test("language switcher leads from a Post to its Translation and back", async ({
  page,
}) => {
  await page.goto("/blog/hello-world/");
  await languageLinks(page).getByRole("link", { name: "FR" }).click();
  await expect(page).toHaveURL("/fr/blog/bonjour-le-monde/");
  await languageLinks(page).getByRole("link", { name: "EN" }).click();
  await expect(page).toHaveURL("/blog/hello-world/");
});

test("language switcher leads from a Project to its Translation and back", async ({
  page,
}) => {
  await page.goto("/projects/sample-project/");
  await languageLinks(page).getByRole("link", { name: "FR" }).click();
  await expect(page).toHaveURL("/fr/projets/exemple-de-projet/");
  await languageLinks(page).getByRole("link", { name: "EN" }).click();
  await expect(page).toHaveURL("/projects/sample-project/");
});

test("language switcher is absent from a page without equivalent", async ({
  page,
}) => {
  await page.goto("/404.html");

  await expect(languageLinks(page)).toHaveCount(0);
});

test("language switcher shows a visible keyboard focus", async ({ page }) => {
  await page.goto("/legal/");
  await page
    .getByRole("banner")
    .getByRole("navigation", { name: "Profiles" })
    .getByRole("link")
    .last()
    .focus();
  await page.keyboard.press("Tab");

  const link = languageLinks(page).getByRole("link", { name: "EN" });
  await expect(link).toBeFocused();
  await expect(link).toHaveCSS("outline-width", "3px");
});

for (const path of ["/legal/", "/fr/mentions-legales/"]) {
  for (const width of [320, 432, 768, 1024]) {
    test(`header of ${path} fits a ${String(width)}px viewport`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(path);

      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );
      expect(overflow).toBe(0);
    });
  }
}
