import { expect, test } from "@playwright/test";

test.describe("table of contents in the sidebar", () => {
  test("shows the progress and the section being read", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 600 });
    await page.goto("/how-i-work/");
    const toc = page
      .getByRole("banner")
      .getByRole("navigation", { name: "On this page" });
    const current = toc.locator("[aria-current]");

    await expect(toc).toContainText("0%");
    await expect(current).toHaveText("TL;DR");
    await toc.getByRole("link", { name: "Testing and quality" }).click();
    await expect(current).toHaveText("Testing and quality");
    await expect(toc.locator(".is-read")).toHaveText([
      "TL;DR",
      "How I scope a project",
      "My default architecture",
    ]);

    await page.mouse.move(800, 300);
    await page.mouse.wheel(0, 20_000);
    await expect(toc).toContainText("100%");
  });

  test("shows subsections only for the section being read", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 520 });
    await page.goto("/blog/hello-world/");
    const toc = page
      .getByRole("banner")
      .getByRole("navigation", { name: "On this page" });

    await toc.getByRole("link", { name: "First section" }).click();
    await expect(toc.getByRole("link", { name: "Subsection" })).toBeVisible();
    await toc.getByRole("link", { name: "Second section" }).click();
    await expect(toc.locator("[aria-current]")).toHaveText("Second section");
    await expect(toc.getByRole("link", { name: "Subsection" })).toBeHidden();
  });

  test.describe("without JavaScript", () => {
    test.use({ javaScriptEnabled: false });

    test("lists every heading", async ({ page }) => {
      await page.goto("/blog/hello-world/");

      await expect(
        page
          .getByRole("navigation", { name: "On this page" })
          .getByRole("link"),
      ).toHaveCount(3);
    });
  });
});

test("table of contents is folded in the content on small screens", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/blog/hello-world/");
  const links = page
    .getByRole("main")
    .getByRole("navigation", { name: "On this page" })
    .getByRole("link");

  await expect(links).toHaveCount(0);
  await page.getByText("On this page").filter({ visible: true }).click();
  await expect(links).toHaveText([
    "First section",
    "A subsection",
    "Second section",
  ]);
});
