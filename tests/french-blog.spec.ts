import { expect, test } from "@playwright/test";

test.describe("French blog", () => {
  test("lists published Posts in French and excludes drafts", async ({
    page,
  }) => {
    await page.goto("/fr/blog/");

    await expect(
      page.getByRole("link", { name: "Bonjour le monde" }),
    ).toHaveAttribute("href", "/fr/blog/bonjour-le-monde/");
    await expect(
      page.getByRole("link", { name: "Beaucoup de code" }),
    ).toHaveAttribute("href", "/fr/blog/beaucoup-de-code/");
    await expect(page.getByRole("main").getByRole("article")).toHaveCount(2);
  });

  test("is reached from the French navigation", async ({ page }) => {
    await page.goto("/fr/mentions-legales/");
    await page
      .getByRole("navigation", { name: "Principale" })
      .getByRole("link", { name: "Blog" })
      .click();

    await expect(page).toHaveURL("/fr/blog/");
  });

  test("Post page shows its content and labels in French", async ({ page }) => {
    await page.goto("/fr/blog/bonjour-le-monde/");

    await expect(page).toHaveTitle("Bonjour le monde | Bastien Tanésie");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Bonjour le monde",
    );
    await expect(
      page.getByText("Paragraphe d’introduction de l’exemple de Post."),
    ).toBeVisible();
    await expect(page.getByText("1 min de lecture")).toBeVisible();
    await expect(page.getByText("Assisté par IA")).toBeVisible();
    await expect(page.getByRole("article").getByRole("time")).toHaveText(
      "2026-01-15",
    );
    await expect(
      page.getByRole("list", { name: "Tags" }).getByRole("link"),
    ).toHaveText(["Web", "Outillage"]);
    await expect(
      page.getByRole("img", { name: "Exemple de couverture" }),
    ).toBeVisible();
  });

  test("headings are listed and anchored in French", async ({ page }) => {
    await page.goto("/fr/blog/bonjour-le-monde/");

    await page
      .getByRole("navigation", { name: "Sur cette page" })
      .getByRole("link", { name: "Deuxième section" })
      .click();
    await expect(page).toHaveURL(/#deuxi%C3%A8me-section$/);
    await expect(
      page.getByRole("link", { name: "Lien vers cette section" }),
    ).toHaveCount(3);
  });

  test("a Post has no French page under its English identifier", async ({
    request,
  }) => {
    const response = await request.get("/fr/blog/hello-world/");
    expect(response.status()).toBe(404);
  });
});

test.describe("French Post tags", () => {
  test("a Post tag leads to the French Posts with that tag", async ({
    page,
  }) => {
    await page.goto("/fr/blog/bonjour-le-monde/");
    await page.getByRole("link", { name: "Web", exact: true }).click();

    await expect(page).toHaveURL("/fr/blog/tags/web/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Articles avec le tag Web",
    );
    await expect(page.getByRole("main").getByRole("article")).toHaveCount(1);
    await expect(
      page.getByRole("link", { name: "Bonjour le monde" }),
    ).toHaveAttribute("href", "/fr/blog/bonjour-le-monde/");
  });

  test("index filters tags on their French label", async ({ page }) => {
    await page.goto("/fr/blog/");
    await page.getByRole("link", { name: "Parcourir par tag" }).click();

    await expect(page).toHaveURL("/fr/blog/tags/");
    const links = page.getByRole("list", { name: "Tags" }).getByRole("link");
    await expect(links).toHaveText(["Outillage (2)", "Web (1)"]);
    await page.getByLabel("Filtrer les tags").fill("outil");
    await expect(links).toHaveText(["Outillage (2)"]);
    await links.click();
    await expect(page).toHaveURL("/fr/blog/tags/tooling/");
  });
});
