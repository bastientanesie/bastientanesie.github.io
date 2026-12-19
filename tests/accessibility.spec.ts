import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const wcagTags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

const pages = [
  { name: "home page", path: "/" },
  { name: "French home page", path: "/fr/" },
  { name: "blog list", path: "/blog/" },
  { name: "Post page", path: "/blog/hello-world/" },
  { name: "projects list", path: "/projects/" },
  { name: "Project page", path: "/projects/sample-project/" },
  { name: "How I work page", path: "/how-i-work/" },
  { name: "French How I work page", path: "/fr/ma-facon-de-travailler/" },
  { name: "credits page", path: "/credits/" },
  { name: "French credits page", path: "/fr/credits/" },
  { name: "legal notice", path: "/legal/" },
  { name: "French legal notice", path: "/fr/mentions-legales/" },
  { name: "French blog list", path: "/fr/blog/" },
  { name: "French Post page", path: "/fr/blog/bonjour-le-monde/" },
  { name: "French Post tag index", path: "/fr/blog/tags/" },
  { name: "French Post tag page", path: "/fr/blog/tags/web/" },
  { name: "French projects list", path: "/fr/projets/" },
  { name: "French Project page", path: "/fr/projets/exemple-de-projet/" },
  { name: "French Project tag index", path: "/fr/projets/tags/" },
  { name: "French Project tag page", path: "/fr/projets/tags/web/" },
  { name: "404 page", path: "/404.html" },
];

for (const { name, path } of pages) {
  for (const colorScheme of ["light", "dark"] as const) {
    test(`${name} has no detectable accessibility violations (${colorScheme})`, async ({
      page,
    }) => {
      await page.emulateMedia({ colorScheme });
      await page.goto(path);

      const { violations } = await new AxeBuilder({ page })
        .withTags(wcagTags)
        .analyze();

      expect(violations).toEqual([]);
    });
  }
}

for (const colorScheme of ["light", "dark"] as const) {
  test(`open French mobile menu has no detectable accessibility violations (${colorScheme})`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme });
    await page.setViewportSize({ width: 375, height: 700 });
    await page.goto("/fr/mentions-legales/");
    await page.getByRole("button", { name: "Menu" }).click();

    const { violations } = await new AxeBuilder({ page })
      .withTags(wcagTags)
      .analyze();

    expect(violations).toEqual([]);
  });

  test(`open mobile menu has no detectable accessibility violations (${colorScheme})`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme });
    await page.setViewportSize({ width: 375, height: 700 });
    await page.goto("/");
    await page.getByRole("button", { name: "Menu" }).click();

    const { violations } = await new AxeBuilder({ page })
      .withTags(wcagTags)
      .analyze();

    expect(violations).toEqual([]);
  });
}
