import { expect, test, type Page } from "@playwright/test";
import { storedEntries, switcherLink } from "./language";

async function expectEnglishHome(page: Page) {
  await page.waitForLoadState("load");
  await expect(page).toHaveURL("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
}

for (const locale of ["fr-FR", "fr-CA"]) {
  test.describe(`${locale} visitor`, () => {
    test.use({ locale });

    test("is redirected from / to /fr/ without storing anything", async ({
      page,
    }) => {
      await page.goto("/");

      await expect(page).toHaveURL("/fr/");
      expect(await storedEntries(page)).toEqual([]);
    });
  });
}

for (const locale of ["en-US", "de-DE"]) {
  test.describe(`${locale} visitor`, () => {
    test.use({ locale });

    test("stays on the English home page", async ({ page }) => {
      await page.goto("/");

      await expectEnglishHome(page);
    });
  });
}

test.describe("English-speaking visitor who chose French", () => {
  test.use({ locale: "en-US" });

  test("is redirected from / to /fr/ on later visits", async ({ page }) => {
    await page.goto("/legal/");
    await switcherLink(page, "FR").click();
    await expect(page).toHaveURL("/fr/mentions-legales/");
    await page.goto("/");

    await expect(page).toHaveURL("/fr/");
  });
});

test.describe("French-speaking visitor", () => {
  test.use({ locale: "fr-FR" });

  test("leaves the home page with a single Back", async ({ page }) => {
    await page.goto("/legal/");
    await page
      .getByRole("banner")
      .getByRole("link", { name: "Home", exact: true })
      .click();
    await expect(page).toHaveURL("/fr/");
    await page.goBack();

    await expect(page).toHaveURL("/legal/");
  });

  test("stays on / after choosing EN, later visits included", async ({
    page,
    context,
  }) => {
    await page.goto("/");
    await expect(page).toHaveURL("/fr/");
    await switcherLink(page, "EN").click();
    await expectEnglishHome(page);
    await page.reload();
    await expectEnglishHome(page);

    const laterVisit = await context.newPage();
    await laterVisit.goto("/");
    await expectEnglishHome(laterVisit);
  });

  test("reads the English home page opened by a middle-click on EN", async ({
    page,
    context,
  }) => {
    await page.goto("/fr/");
    const newTab = context.waitForEvent("page");
    await switcherLink(page, "EN").click({ button: "middle" });

    await expectEnglishHome(await newTab);
    await expect(page).toHaveURL("/fr/");
    expect(await storedEntries(page)).toEqual([["language", "en"]]);
  });

  for (const accessor of ["localStorage", "setItem"] as const) {
    test(`can read the English home page when ${accessor} throws`, async ({
      page,
    }) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await page.addInitScript((failing) => {
        const deny = () => {
          throw new DOMException("Access denied", "SecurityError");
        };
        if (failing === "localStorage") {
          Object.defineProperty(window, "localStorage", { get: deny });
        } else {
          Storage.prototype.setItem = deny;
        }
      }, accessor);

      await page.goto("/");
      await expectEnglishHome(page);
      await page.goto("/fr/");
      await switcherLink(page, "EN").click();
      await expectEnglishHome(page);
      expect(errors).toEqual([]);
    });
  }
});

for (const locale of ["fr-FR", "en-US"]) {
  test.describe(`${locale} visitor on every page but /`, () => {
    test.use({ locale });

    test("is never redirected", async ({ page, request }) => {
      const sitemap = await (await request.get("/sitemap-0.xml")).text();
      const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
        .map((match) => new URL(match[1] ?? "").pathname)
        .filter((path) => path !== "/");
      expect(paths).toContain("/fr/");
      expect(paths).toContain("/legal/");

      for (const path of [...paths, "/404.html"]) {
        await page.goto(path);
        await expect(page).toHaveURL(path);
      }
    });
  });
}

test.describe("French-speaking visitor without JavaScript", () => {
  test.use({ locale: "fr-FR", javaScriptEnabled: false });

  test("stays on the English home page", async ({ page }) => {
    await page.goto("/");

    await expectEnglishHome(page);
  });
});
