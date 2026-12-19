import { expect, test } from "@playwright/test";

test.describe("credits", () => {
  test("lists Credits grouped by category", async ({ page }) => {
    await page.goto("/credits/");

    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Credits");
    await expect(
      page.getByRole("heading", { level: 2, name: "Frameworks and libraries" }),
    ).toBeVisible();
    await expect(page.getByRole("link", { name: "Astro" })).toHaveAttribute(
      "href",
      "https://astro.build/",
    );
  });

  test("is reachable from the footer", async ({ page }) => {
    await page.goto("/");

    await page
      .getByRole("contentinfo")
      .getByRole("link", { name: "Credits" })
      .click();

    await expect(page).toHaveURL("/credits/");
  });
});

test.describe("French credits", () => {
  test("lists Credits with French categories and descriptions", async ({
    page,
  }) => {
    await page.goto("/fr/credits/");

    await expect(page).toHaveTitle("Crédits | Bastien Tanésie");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Crédits");
    await expect(page.getByRole("heading", { level: 2 })).toHaveText([
      "Remerciements",
      "Frameworks et bibliothèques",
      "Polices et images",
      "Outils",
      "Méthode de travail",
      "Services",
    ]);
    const astro = page.getByRole("listitem").filter({ hasText: "Astro" });
    await expect(astro).toContainText("Framework de sites statiques");
    await expect(astro.getByRole("link")).toHaveAttribute(
      "href",
      "https://astro.build/",
    );
  });

  test("lists the same Credits as the English page", async ({ page }) => {
    const readCreditLinks = () =>
      page
        .getByRole("main")
        .getByRole("link")
        .evaluateAll((links) => links.map((link) => link.getAttribute("href")));

    await page.goto("/credits/");
    const englishLinks = await readCreditLinks();
    await page.goto("/fr/credits/");

    expect(englishLinks.length).toBeGreaterThan(0);
    expect(await readCreditLinks()).toEqual(englishLinks);
  });

  test("is reachable from the French footer", async ({ page }) => {
    await page.goto("/fr/mentions-legales/");

    await page
      .getByRole("contentinfo")
      .getByRole("link", { name: "Crédits" })
      .click();

    await expect(page).toHaveURL("/fr/credits/");
  });
});
