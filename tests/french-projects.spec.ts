import { expect, test } from "@playwright/test";

test.describe("French projects", () => {
  test("lists published Projects in French and excludes drafts", async ({
    page,
  }) => {
    await page.goto("/fr/projets/");

    await expect(page).toHaveTitle("Projets | Bastien Tanésie");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Projets");
    await expect(
      page.getByRole("link", { name: "Exemple de projet" }),
    ).toHaveAttribute("href", "/fr/projets/exemple-de-projet/");
    await expect(
      page.getByRole("link", { name: "Projet en cours" }),
    ).toHaveAttribute("href", "/fr/projets/projet-en-cours/");
    await expect(page.getByRole("main").getByRole("article")).toHaveCount(2);
    await expect(
      page.getByRole("link", { name: "Parcourir par tag" }),
    ).toBeVisible();
  });

  test("is reached from the French navigation", async ({ page }) => {
    await page.goto("/fr/mentions-legales/");
    await page
      .getByRole("navigation", { name: "Principale" })
      .getByRole("link", { name: "Projets" })
      .click();

    await expect(page).toHaveURL("/fr/projets/");
  });

  test("Project page shows its content, role, period, tags and logo in French", async ({
    page,
  }) => {
    await page.goto("/fr/projets/exemple-de-projet/");

    await expect(page).toHaveTitle("Exemple de projet | Bastien Tanésie");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Exemple de projet",
    );
    await expect(
      page.getByText("Corps de l’exemple de Project."),
    ).toBeVisible();
    await expect(page.locator("article header p")).toHaveText(
      /Développeur principal · Sample client \(via Sample studio\) · mars 2023\s+–\s+juin 2024/,
    );
    await expect(
      page.getByRole("list", { name: "Tags techniques" }).getByRole("link"),
    ).toHaveText(["Web"]);
    await expect(
      page.getByRole("list", { name: "Tags de compétences" }).getByRole("link"),
    ).toHaveText(["Backend", "Gestion de projet"]);
    await expect(
      page.getByRole("img", { name: "Exemple de logo" }),
    ).toBeVisible();
  });

  test("ongoing Project shows an open-ended period in French", async ({
    page,
  }) => {
    await page.goto("/fr/projets/projet-en-cours/");

    await expect(page.locator("article header p")).toHaveText(
      /Architecte · Ongoing client · janv\. 2025\s+–\s+aujourd’hui/,
    );
  });

  test("a Project has no French page under its English identifier", async ({
    request,
  }) => {
    const response = await request.get("/fr/projets/sample-project/");
    expect(response.status()).toBe(404);
  });
});
