import { expect, test } from "@playwright/test";

test.describe("French How I work page", () => {
  test("covers every topic of the English page in French", async ({ page }) => {
    await page.goto("/fr/ma-facon-de-travailler/");

    await expect(page).toHaveTitle("Ma façon de travailler | Bastien Tanésie");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Ma façon de travailler",
    );
    await expect(page.getByRole("heading", { level: 2 })).toHaveText([
      "En bref",
      "Comment je cadre un projet",
      "Mon architecture par défaut",
      "Tests et qualité",
      "Outils et DevOps",
      "Ma pratique de l’IA et de la programmation agentique",
      "Comment je travaille en équipe",
      "Les compromis que j’assume",
      "Envie d’en discuter\u00a0?",
    ]);
    await expect(
      page
        .getByRole("main")
        .getByRole("link", { name: "Me contacter sur LinkedIn" }),
    ).toHaveAttribute("href", /linkedin\.com/);
  });

  test("is reachable from the French navigation", async ({ page }) => {
    await page.goto("/fr/mentions-legales/");

    await page
      .getByRole("navigation", { name: "Principale" })
      .getByRole("link", { name: "Ma façon de travailler" })
      .click();

    await expect(page).toHaveURL("/fr/ma-facon-de-travailler/");
  });
});
