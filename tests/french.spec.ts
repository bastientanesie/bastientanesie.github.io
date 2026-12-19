import { expect, test } from "@playwright/test";

test.describe("French legal notice", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/fr/mentions-legales/");
  });

  test("covers publisher, host, tracking and logs in French", async ({
    page,
  }) => {
    await expect(page).toHaveTitle("Mentions légales | Bastien Tanésie");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Mentions légales",
    );
    await expect(page.getByRole("heading", { level: 2 })).toHaveText([
      "Éditeur",
      "Hébergement",
      "Suivi",
      "Journaux du serveur",
    ]);
  });

  test("shows the shared interface in French", async ({ page }) => {
    await expect(
      page.getByRole("link", { name: "Aller au contenu" }),
    ).toBeAttached();
    await expect(
      page.getByRole("navigation", { name: "Principale" }).getByRole("link"),
    ).toHaveText(["Accueil", "Ma façon de travailler", "Projets", "Blog"]);
    await expect(page.getByRole("group", { name: "Thème" })).toBeVisible();
    await expect(
      page.getByRole("contentinfo").getByRole("navigation", {
        name: "Profils",
      }),
    ).toBeVisible();
  });

  test("links to the French page when it exists, to the English one otherwise", async ({
    page,
  }) => {
    const footer = page.getByRole("contentinfo");

    await expect(
      footer.getByRole("link", { name: "Mentions légales" }),
    ).toHaveAttribute("href", "/fr/mentions-legales/");
    await expect(page.getByRole("link", { name: "Projets" })).toHaveAttribute(
      "href",
      "/projects/",
    );
  });
});
