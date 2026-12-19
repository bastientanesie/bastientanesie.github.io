import { expect, test } from "@playwright/test";

test.describe("projects", () => {
  test("lists published Projects", async ({ page }) => {
    await page.goto("/projects/");

    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Projects",
    );
    await expect(
      page.getByRole("link", { name: "Sample project" }),
    ).toHaveAttribute("href", "/projects/sample-project/");
    await expect(page.getByText("Unpublished project")).toHaveCount(0);
  });

  test("card shows the Listed tags, or the Tech tags by default", async ({
    page,
  }) => {
    await page.goto("/projects/");
    const tagsOf = (name: string) =>
      page
        .getByRole("article")
        .filter({ has: page.getByRole("link", { name }) })
        .getByRole("list", { name: "Tags" })
        .getByRole("listitem");

    await expect(tagsOf("Sample project")).toHaveText(["Web", "Backend"]);
    await expect(tagsOf("Ongoing project")).toHaveText(["Web"]);
  });

  test("draft Project has no page", async ({ request }) => {
    const response = await request.get("/projects/unpublished-project/");
    expect(response.status()).toBe(404);
  });

  test("Project page shows role, client, employer, period, tags and logo", async ({
    page,
  }) => {
    await page.goto("/projects/sample-project/");

    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Sample project",
    );
    const facts = page.getByRole("article").getByRole("definition");

    await expect(facts).toHaveText([
      "Lead developer",
      "Sample client",
      "Sample studio",
      /Mar 2023\s+–\s+Jun 2024/,
    ]);
    await expect(
      page.getByRole("list", { name: "Technologies" }).getByText("Web"),
    ).toBeVisible();
    await expect(
      page.getByRole("list", { name: "Skills" }).getByText("Backend"),
    ).toBeVisible();
    await expect(page.getByRole("img", { name: "Sample logo" })).toBeVisible();
  });

  test("ongoing Project shows an open-ended period", async ({ page }) => {
    await page.goto("/projects/ongoing-project/");

    const facts = page.getByRole("article").getByRole("definition");

    await expect(facts).toHaveText([
      "Architect",
      "Ongoing client",
      /Jan 2025\s+–\s+present/,
    ]);
    await expect(page.getByRole("term")).toHaveText([
      "Role",
      "Client",
      "Period",
    ]);
  });

  test("Project page leads to other Projects", async ({ page }) => {
    await page.goto("/projects/sample-project/");

    await expect(
      page
        .getByRole("complementary", { name: "Other projects" })
        .getByRole("link"),
    ).toHaveAttribute("href", "/projects/ongoing-project/");
  });
});

test("Project logo is served in 480/720/1080 widths", async ({ page }) => {
  await page.goto("/projects/sample-project/");

  const srcsets = await page
    .locator("article picture source")
    .evaluateAll((els) => els.map((el) => el.getAttribute("srcset") ?? ""));
  expect(srcsets.length).toBeGreaterThan(0);
  for (const srcset of srcsets) {
    expect(srcset).toMatch(/480w.*720w.*1080w/s);
  }
});
