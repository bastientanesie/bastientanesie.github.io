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
    const facts = page.getByRole("article").getByRole("definition");

    await expect(facts).toHaveText([
      "Développeur principal",
      "Sample client",
      "Sample studio",
      /mars 2023\s+–\s+juin 2024/,
    ]);
    await expect(page.getByRole("term")).toHaveText([
      "Rôle",
      "Client",
      "Employeur",
      "Période",
    ]);
    await expect(
      page.getByRole("list", { name: "Technologies" }).getByRole("link"),
    ).toHaveText(["Web"]);
    await expect(
      page.getByRole("list", { name: "Compétences" }).getByRole("link"),
    ).toHaveText(["Backend", "Gestion de projet"]);
    await expect(
      page.getByRole("img", { name: "Exemple de logo" }),
    ).toBeVisible();
  });

  test("ongoing Project shows an open-ended period in French", async ({
    page,
  }) => {
    await page.goto("/fr/projets/projet-en-cours/");

    const facts = page.getByRole("article").getByRole("definition");

    await expect(facts).toHaveText([
      "Architecte",
      "Ongoing client",
      /janv\. 2025\s+–\s+aujourd’hui/,
    ]);
  });

  test("a Project has no French page under its English identifier", async ({
    request,
  }) => {
    const response = await request.get("/fr/projets/sample-project/");
    expect(response.status()).toBe(404);
  });
});

test.describe("French Project tags", () => {
  test("a Project tag leads to the French Projects with that tag", async ({
    page,
  }) => {
    await page.goto("/fr/projets/exemple-de-projet/");
    await page.getByRole("link", { name: "Gestion de projet" }).click();

    await expect(page).toHaveURL("/fr/projets/tags/project-management/");
    await expect(page).toHaveTitle(
      "Projets avec le tag Gestion de projet | Bastien Tanésie",
    );
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Projets avec le tag Gestion de projet",
    );
    await expect(page.getByRole("main").getByRole("article")).toHaveCount(1);
    await expect(
      page.getByRole("link", { name: "Exemple de projet" }),
    ).toHaveAttribute("href", "/fr/projets/exemple-de-projet/");
    await page.getByRole("link", { name: "Tous les tags des projets" }).click();
    await expect(page).toHaveURL("/fr/projets/tags/");
  });

  test("index groups tags and sorts them by French label", async ({ page }) => {
    await page.goto("/fr/projets/");
    await page.getByRole("link", { name: "Parcourir par tag" }).click();

    await expect(page).toHaveURL("/fr/projets/tags/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Tags des projets",
    );
    await expect(
      page.getByRole("list", { name: "Technologies" }).getByRole("link"),
    ).toHaveText(["Web (2)"]);
    await expect(
      page.getByRole("list", { name: "Compétences" }).getByRole("link"),
    ).toHaveText([
      "Backend (1)",
      "DevOps (1)",
      "Encadrement d’équipe (1)",
      "Gestion de projet (1)",
    ]);
  });

  test("index filters tags on their French label, with or without accents", async ({
    page,
  }) => {
    await page.goto("/fr/projets/tags/");
    const tags = page.locator("main").getByRole("link", { name: /\(\d+\)/ });

    for (const query of ["équipe", "equipe", "EQUIPE"]) {
      await page.getByLabel("Filtrer les tags").fill(query);
      await expect(tags).toHaveText(["Encadrement d’équipe (1)"]);
    }
    await tags.click();
    await expect(page).toHaveURL("/fr/projets/tags/team-lead/");
  });
});
