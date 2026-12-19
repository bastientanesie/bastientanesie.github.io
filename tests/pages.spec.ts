import { expect, test } from "@playwright/test";

test.describe("home page", () => {
  test("presents the landing page and its Featured projects", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Laravel & Vue.js Lead Developer",
    );
    await expect(
      page.getByRole("link", { name: "Get in touch on LinkedIn" }).first(),
    ).toHaveAttribute("href", /linkedin\.com/);

    const featured = page.getByRole("region", { name: "Featured projects" });
    await expect(
      featured.getByRole("link", { name: "Sample project" }),
    ).toHaveAttribute("href", "/projects/sample-project/");
    await expect(featured.getByText("Ongoing project")).toHaveCount(0);
  });
});

test.describe("static pages", () => {
  const pages = [
    { path: "/legal/", heading: "Legal notice" },
    { path: "/how-i-work/", heading: "How I work" },
  ];

  for (const { path, heading } of pages) {
    test(`${path} renders its heading`, async ({ page }) => {
      await page.goto(path);

      await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
    });
  }

  for (const path of ["/about/"]) {
    test(`${path} is not published in production`, async ({ request }) => {
      expect((await request.get(path)).status()).toBe(404);
    });
  }

  test("legal notice covers publisher, host, tracking and logs", async ({
    page,
  }) => {
    await page.goto("/legal/");

    for (const name of ["Publisher", "Hosting", "Tracking", "Server logs"]) {
      await expect(page.getByRole("heading", { level: 2, name })).toBeVisible();
    }
  });

  test("legal notice is reachable from the footer", async ({ page }) => {
    await page.goto("/");

    await page
      .getByRole("contentinfo")
      .getByRole("link", { name: "Legal notice" })
      .click();

    await expect(page).toHaveURL("/legal/");
  });
});

test.describe("404 page", () => {
  const versions = [
    {
      lang: "en",
      heading: "Page not found",
      link: "Back to the home page",
      home: "/",
    },
    {
      lang: "fr",
      heading: "Page introuvable",
      link: "Retour à l’accueil",
      home: "/fr/",
    },
  ];

  for (const javaScriptEnabled of [true, false]) {
    test.describe(`with JavaScript ${javaScriptEnabled ? "on" : "off"}`, () => {
      test.use({ locale: "fr-FR", javaScriptEnabled });

      for (const { lang, heading, link, home } of versions) {
        test(`reads in "${lang}" and links to ${home}`, async ({ page }) => {
          await page.goto("/404.html");

          const version = page.getByRole("main").locator(`[lang="${lang}"]`);
          await expect(
            version.getByRole("heading", { name: heading }),
          ).toBeVisible();
          await expect(
            version.getByRole("link", { name: link }),
          ).toHaveAttribute("href", home);
          await expect(page).toHaveURL("/404.html");
        });
      }
    });
  }

  test("is described in both languages", async ({ page }) => {
    await page.goto("/404.html");

    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      "The requested page does not exist. La page demandée n’existe pas.",
    );
  });

  test("is served with a 404 status for an unknown French URL", async ({
    page,
  }) => {
    const response = await page.goto("/fr/inconnue/");

    expect(response?.status()).toBe(404);
    await expect(
      page.getByRole("heading", { name: "Page introuvable" }),
    ).toBeVisible();
  });
});
