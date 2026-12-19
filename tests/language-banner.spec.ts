import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { storedEntries, switcherLink } from "./language";

const englishPage = "/legal/";
const frenchPage = "/fr/mentions-legales/";

const banner = (page: Page) =>
  page.getByRole("complementary", { name: /^(Language|Langue)$/ });

const directions = [
  {
    browserLocale: "fr-CA",
    from: englishPage,
    to: frenchPage,
    otherPage: "/credits/",
    displayedLanguage: "en",
    message: "Cette page existe aussi en français.",
    link: "Lire en français",
    close: "Fermer",
  },
  {
    browserLocale: "en-GB",
    from: frenchPage,
    to: englishPage,
    otherPage: "/fr/credits/",
    displayedLanguage: "fr",
    message: "This page is also available in English.",
    link: "Read in English",
    close: "Close",
  },
];

for (const direction of directions) {
  const { browserLocale, from, to, otherPage, displayedLanguage } = direction;

  test.describe(`${browserLocale} visitor on ${from}`, () => {
    test.use({ locale: browserLocale });

    test("is offered the equivalent page and is never redirected", async ({
      page,
    }) => {
      await page.goto(from);

      await expect(banner(page)).toContainText(
        `${direction.message} ${direction.link}`,
      );
      await expect(page).toHaveURL(from);
      await banner(page).getByRole("link", { name: direction.link }).click();

      await expect(page).toHaveURL(to);
      await expect(banner(page)).toBeHidden();
    });

    test("stores nothing by merely visiting pages", async ({ page }) => {
      await page.goto(from);
      await expect(banner(page)).toBeVisible();
      await page.goto(to);

      expect(await storedEntries(page)).toEqual([]);
    });

    test("no longer sees the banner after closing it", async ({ page }) => {
      await page.goto(otherPage);
      await expect(banner(page)).toBeVisible();
      await page.goto(from);
      await banner(page).getByRole("button", { name: direction.close }).click();

      await expect(banner(page)).toBeHidden();
      expect(await storedEntries(page)).toEqual([
        ["language", displayedLanguage],
      ]);
      await page.reload();
      await expect(banner(page)).toBeHidden();
      await page.goBack();
      await expect(page).toHaveURL(otherPage);
      await expect(banner(page)).toBeHidden();

      await page.goto(to);
      await expect(banner(page)).toBeVisible();
    });

    test("keeps the banner after a middle-click on its close button", async ({
      page,
    }) => {
      await page.goto(from);
      await banner(page)
        .getByRole("button", { name: direction.close })
        .click({ button: "middle" });

      await expect(banner(page)).toBeVisible();
      expect(await storedEntries(page)).toEqual([]);
    });

    test("closes the banner from the keyboard with a visible focus", async ({
      page,
    }) => {
      await page.goto(from);
      await page.keyboard.press("Tab");
      await page.keyboard.press("Tab");
      const link = banner(page).getByRole("link");
      await expect(link).toBeFocused();
      await expect(link).toHaveCSS("outline-width", "3px");

      await page.keyboard.press("Tab");
      const close = banner(page).getByRole("button");
      await expect(close).toBeFocused();
      await expect(close).toHaveCSS("outline-width", "3px");
      await page.keyboard.press("Enter");

      await expect(banner(page)).toBeHidden();
    });

    for (const width of [320, 1280]) {
      test(`sees a banner that fits and does not shift a ${String(width)}px page`, async ({
        page,
      }) => {
        await page.setViewportSize({ width, height: 700 });
        await page.goto(from);
        await expect(banner(page)).toBeVisible();

        const { shift, overflow } = await page.evaluate(
          () =>
            new Promise<{ shift: number; overflow: number }>((resolve) => {
              const root = document.documentElement;
              let total = 0;
              new PerformanceObserver((list) => {
                for (const entry of list.getEntries()) {
                  total += (entry as PerformanceEntry & { value: number })
                    .value;
                }
              }).observe({ type: "layout-shift", buffered: true });
              setTimeout(() => {
                resolve({
                  shift: total,
                  overflow: root.scrollWidth - root.clientWidth,
                });
              }, 300);
            }),
        );
        expect(shift).toBeLessThanOrEqual(0.05);
        expect(overflow).toBe(0);
      });
    }

    for (const colorScheme of ["light", "dark"] as const) {
      test(`sees an accessible banner (${colorScheme})`, async ({ page }) => {
        await page.emulateMedia({ colorScheme });
        await page.goto(from);
        await expect(banner(page)).toBeVisible();

        const { violations } = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
          .analyze();
        expect(violations).toEqual([]);
      });
    }

    test("can use the site when localStorage is unavailable", async ({
      page,
    }) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (message) => {
        if (message.type() === "error") errors.push(message.text());
      });
      await page.addInitScript(() => {
        Object.defineProperty(window, "localStorage", {
          get() {
            throw new DOMException("Access denied", "SecurityError");
          },
        });
      });

      await page.goto(from);
      await banner(page).getByRole("button").click();
      await expect(banner(page)).toBeHidden();
      await switcherLink(
        page,
        displayedLanguage === "en" ? "FR" : "EN",
      ).click();

      await expect(page).toHaveURL(to);
      expect(errors).toEqual([]);
    });
  });
}

test.describe("language switcher", () => {
  test.use({ locale: "en-US" });

  test("stores the chosen language, which wins over the browser's", async ({
    page,
  }) => {
    await page.goto(englishPage);
    await switcherLink(page, "FR").click();

    await expect(page).toHaveURL(frenchPage);
    await expect(banner(page)).toBeHidden();
    expect(await storedEntries(page)).toEqual([["language", "fr"]]);
    await page.goto(englishPage);
    await expect(banner(page)).toBeVisible();
  });
});

test.describe("visitor who asks for neither French nor English", () => {
  test.use({ locale: "de-DE" });

  for (const path of [englishPage, frenchPage]) {
    test(`sees no banner on ${path}`, async ({ page }) => {
      await page.goto(path);

      await expect(page).toHaveURL(path);
      await expect(banner(page)).toBeHidden();
    });
  }
});

test("the first supported browser language wins", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "languages", {
      value: ["de-DE", "fr-CH", "en-US"],
    });
  });
  await page.goto(englishPage);

  await expect(banner(page)).toBeVisible();
});

for (const { locale, paths } of [
  { locale: "fr-FR", paths: ["/404.html"] },
  { locale: "en-US", paths: ["/", "/404.html"] },
  { locale: "de-DE", paths: ["/", "/404.html"] },
]) {
  test.describe(`${locale} visitor`, () => {
    test.use({ locale });

    for (const path of paths) {
      test(`gets no banner on ${path}`, async ({ page }) => {
        await page.goto(path);

        await expect(banner(page)).toHaveCount(0);
      });
    }
  });
}

test.describe("English-speaking visitor on the French home page", () => {
  test.use({ locale: "en-GB" });

  test("is offered the English one and is not redirected", async ({ page }) => {
    await page.goto("/fr/");

    await expect(banner(page)).toBeVisible();
    await expect(page).toHaveURL("/fr/");
    await banner(page).getByRole("link", { name: "Read in English" }).click();

    await expect(page).toHaveURL("/");
  });
});

test.describe("without JavaScript", () => {
  test.use({ locale: "fr-FR", javaScriptEnabled: false });

  test("the banner stays hidden", async ({ page }) => {
    await page.goto(englishPage);

    await expect(banner(page)).toBeHidden();
  });
});
