import { expect, test } from "@playwright/test";

test.describe("French home page", () => {
  test.use({ locale: "fr-FR" });

  test("presents Bastien in French", async ({ page }) => {
    await page.goto("/fr/");

    await expect(page).toHaveTitle(
      "Bastien Tanésie — Lead Developer Laravel & Vue.js",
    );
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Lead Developer Laravel & Vue.js",
    );
    await expect(
      page.getByRole("img", { name: "Portrait illustré de Bastien Tanésie" }),
    ).toBeVisible();
    await expect(page.getByRole("heading", { level: 2 })).toHaveText([
      "Chiffres clés",
      "Ce que j’apporte à votre équipe",
      "Projets à la une",
      "Questions fréquentes",
      "Vous cherchez un lead Laravel et Vue.js\u00a0?",
    ]);
    await expect(
      page.getByRole("region", { name: "Chiffres clés" }).getByRole("term"),
    ).toHaveText(["15 ans", "Plus de 20 projets", "9 projets", "4 casquettes"]);
    await expect(
      page.getByRole("link", { name: "Me contacter sur LinkedIn" }),
    ).toHaveCount(2);
  });

  test("carries as many strengths and questions as the English one", async ({
    page,
  }) => {
    for (const path of ["/", "/fr/"]) {
      await page.goto(path);

      await expect(
        page.getByRole("main").getByRole("heading", { level: 3 }),
      ).toHaveCount(5);
      await expect(page.locator("main details")).toHaveCount(5);
    }
  });

  test("links to the French projects and Featured projects", async ({
    page,
  }) => {
    await page.goto("/fr/");

    const featured = page.getByRole("region", { name: "Projets à la une" });
    await expect(featured.getByRole("article")).toHaveCount(1);
    await expect(
      featured.getByRole("link", { name: "Exemple de projet" }),
    ).toHaveAttribute("href", "/fr/projets/exemple-de-projet/");
    for (const name of ["Voir mes projets", "Tous les projets"]) {
      await expect(page.getByRole("link", { name })).toHaveAttribute(
        "href",
        "/fr/projets/",
      );
    }
  });

  test("describes its questions in French in the FAQPage node", async ({
    page,
  }) => {
    await page.goto("/fr/");

    const json = await page
      .locator('script[type="application/ld+json"]')
      .textContent();
    const { "@graph": graph } = JSON.parse(json ?? "") as {
      "@graph": { "@type": string; mainEntity?: { name: string }[] }[];
    };
    const questions = graph
      .find((node) => node["@type"] === "FAQPage")
      ?.mainEntity?.map(({ name }) => name);
    expect(questions).toEqual([
      "Quel type de poste recherchez-vous\u00a0?",
      "D’où pouvez-vous travailler\u00a0?",
      "Êtes-vous plutôt développeur backend ou frontend\u00a0?",
      "Pouvez-vous intervenir sur une base de code legacy\u00a0?",
      "Où puis-je voir votre travail\u00a0?",
    ]);
  });

  for (const name of ["Bastien Tanésie", "Accueil"]) {
    test(`is reached from French pages through "${name}"`, async ({ page }) => {
      await page.goto("/fr/mentions-legales/");
      await page
        .getByRole("banner")
        .getByRole("link", { name, exact: true })
        .click();

      await expect(page).toHaveURL("/fr/");
      await expect(
        page.getByRole("banner").getByRole("link", { name: "Accueil" }),
      ).toHaveAttribute("aria-current", "page");
    });
  }

  test("is linked both ways with the English one by the switcher", async ({
    page,
  }) => {
    const switcher = page
      .getByRole("banner")
      .getByRole("navigation", { name: /^(Language|Langue)$/ });

    await page.goto("/fr/");
    await switcher.getByRole("link", { name: "EN" }).click();
    await expect(page).toHaveURL("/");
    await switcher.getByRole("link", { name: "FR" }).click();
    await expect(page).toHaveURL("/fr/");
  });
});
