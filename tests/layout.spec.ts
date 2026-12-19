import { expect, test } from "@playwright/test";

const parseRgb = (color: string): number[] =>
  (color.match(/\d+/g) ?? []).slice(0, 3).map(Number);

const luminance = (color: string): number => {
  const [red = 0, green = 0, blue = 0] = parseRgb(color).map((channel) => {
    const value = channel / 255;
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};

const contrastRatio = (first: string, second: string): number => {
  const [lighter = 0, darker = 0] = [luminance(first), luminance(second)].sort(
    (a, b) => b - a,
  );
  return (lighter + 0.05) / (darker + 0.05);
};

const toHex = (color: string): string =>
  `#${parseRgb(color)
    .map((channel) => channel.toString(16).padStart(2, "0"))
    .join("")}`;

test.describe("theme", () => {
  for (const colorScheme of ["light", "dark"] as const) {
    test(`theme-color meta matches the page background (${colorScheme})`, async ({
      page,
    }) => {
      await page.emulateMedia({ colorScheme });
      await page.goto("/");

      const background = await page
        .locator("body")
        .evaluate((body) => getComputedStyle(body).backgroundColor);
      await expect(
        page.locator(`meta[data-scheme=${colorScheme}]`),
      ).toHaveAttribute("content", toHex(background));
    });
  }

  test("stored choice is applied before first paint", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.addInitScript(() => {
      localStorage.setItem("theme", "dark");
    });
    await page.goto("/", { waitUntil: "commit" });

    await expect(page.locator("body")).toHaveCSS(
      "background-color",
      "rgb(13, 14, 8)",
    );
  });

  test("follows the system preference without JavaScript", async ({
    browser,
  }) => {
    const context = await browser.newContext({
      javaScriptEnabled: false,
      colorScheme: "dark",
    });
    const page = await context.newPage();
    await page.goto("/");

    await expect(page.locator("body")).toHaveCSS(
      "background-color",
      "rgb(13, 14, 8)",
    );
    await expect(page.locator("[data-theme-switcher]")).toBeHidden();
    await context.close();
  });

  test("switcher applies and persists the chosen theme without flash", async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/");

    await page.getByRole("button", { name: "Theme: System" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    for (const scheme of ["light", "dark"]) {
      await expect(page.locator(`meta[data-scheme=${scheme}]`)).toHaveAttribute(
        "content",
        "#0d0e08",
      );
    }

    await page.reload({ waitUntil: "commit" });
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await page.getByRole("button", { name: "Theme: Dark" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

    await page.getByRole("button", { name: "Theme: Light" }).click();
    await expect(page.locator("html")).not.toHaveAttribute("data-theme");
    await expect(page.locator("meta[data-scheme=light]")).toHaveAttribute(
      "content",
      "#fcfcf9",
    );
    await expect(
      page.getByRole("button", { name: "Theme: System" }),
    ).toBeVisible();
  });

  test("switcher starts with the opposite of a dark system theme", async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/");

    await page.getByRole("button", { name: "Theme: System" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  });
});

test.describe("navigation", () => {
  for (const viewport of [
    { width: 1000, height: 600 },
    { width: 1280, height: 800 },
    { width: 2560, height: 1440 },
  ]) {
    test(`sidebar fills the height of a ${String(viewport.width)}x${String(viewport.height)} viewport`, async ({
      page,
    }) => {
      await page.setViewportSize(viewport);
      await page.goto("/");

      await expect(
        page.getByRole("navigation", { name: "Main" }).getByRole("link"),
      ).toHaveCount(4);
      await expect(page.getByRole("button", { name: "Menu" })).toBeHidden();
      await page.mouse.wheel(0, 2000);
      await expect(
        page.getByRole("banner").getByRole("link", { name: /LinkedIn/ }),
      ).toBeInViewport({ ratio: 1 });
      const sidebar = await page.locator("#site-menu").boundingBox();
      expect(sidebar?.x).toBe(0);
      expect(Math.abs(sidebar?.y ?? Infinity)).toBeLessThanOrEqual(1);
      expect(sidebar?.height).toBe(viewport.height);
    });
  }

  for (const viewport of [
    { width: 375, height: 700 },
    { width: 844, height: 390 },
    { width: 820, height: 1180 },
  ]) {
    test(`menu opens as a drawer on a ${String(viewport.width)}x${String(viewport.height)} viewport`, async ({
      page,
    }) => {
      await page.setViewportSize(viewport);
      await page.goto("/");

      const navigation = page.getByRole("navigation", { name: "Main" });
      const openMenu = page.getByRole("button", { name: "Menu" });
      await expect(navigation).toBeHidden();
      await openMenu.click();
      await expect(navigation.getByRole("link")).toHaveCount(4);
      await page.keyboard.press("Escape");
      await expect(navigation).toBeHidden();

      await openMenu.click();
      await page.getByRole("button", { name: "Close" }).click();
      await expect(navigation).toBeHidden();
    });
  }

  test("open drawer gives way to the sidebar when a tablet rotates", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 820, height: 1180 });
    await page.goto("/");
    await page.getByRole("button", { name: "Menu" }).click();
    await page.setViewportSize({ width: 1180, height: 820 });

    await expect(page.locator("#site-menu:popover-open")).toHaveCount(0);
    await expect(page.getByRole("navigation", { name: "Main" })).toBeVisible();
  });

  test("top bar follows the scroll, except on short screens", async ({
    page,
  }) => {
    const openMenu = page.getByRole("button", { name: "Menu" });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/how-i-work/");
    await page.mouse.wheel(0, 1500);
    await expect(openMenu).toBeInViewport();

    await page.setViewportSize({ width: 844, height: 390 });
    await expect(openMenu).not.toBeInViewport();
  });

  test("theme switcher works from the drawer", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await page.goto("/");
    await page.getByRole("button", { name: "Menu" }).click();
    await page.getByRole("button", { name: "Theme: System" }).click();

    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  });

  test("profiles are in the sidebar, and in the footer of small screens", async ({
    page,
  }) => {
    await page.goto("/");
    const sidebar = page.getByRole("banner");
    const footer = page.getByRole("contentinfo");

    for (const name of ["LinkedIn", "Bluesky", "GitHub"]) {
      await expect(sidebar.getByRole("link", { name })).toBeVisible();
      await expect(footer.getByRole("link", { name })).toBeHidden();
    }

    await page.setViewportSize({ width: 375, height: 700 });
    for (const name of ["LinkedIn", "Bluesky", "GitHub"]) {
      await expect(footer.getByRole("link", { name })).toBeVisible();
    }
  });

  test("footer lists licenses", async ({ page }) => {
    await page.goto("/");
    const footer = page.getByRole("contentinfo");

    await expect(footer.getByRole("link", { name: /MIT/ })).toBeVisible();
    await expect(footer.getByRole("link", { name: /CC BY-NC/ })).toBeVisible();
  });
});

test.describe("layout", () => {
  test("content width is capped on a 3200px viewport", async ({ page }) => {
    await page.setViewportSize({ width: 3200, height: 1000 });
    await page.goto("/projects/");

    const content = await page.locator("main > div").boundingBox();
    expect(content?.width).toBeLessThanOrEqual(2160);
  });

  test("focus outline is visible and thick", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");

    const outlineWidth = await page
      .locator(":focus")
      .evaluate((element) => getComputedStyle(element).outlineWidth);
    expect(outlineWidth).toBe("3px");
  });

  for (const colorScheme of ["light", "dark"] as const) {
    test(`focus outline keeps a 3:1 contrast on the surface (${colorScheme})`, async ({
      page,
    }) => {
      await page.emulateMedia({ colorScheme });
      await page.goto("/");
      await page.keyboard.press("Tab");

      const [focus, surface] = await page.evaluate(() => {
        const focused = getComputedStyle(
          document.querySelector(":focus") ?? document.body,
        );
        return [
          focused.outlineColor,
          getComputedStyle(document.body).backgroundColor,
        ];
      });
      expect(contrastRatio(focus, surface)).toBeGreaterThanOrEqual(3);
    });
  }

  test("print hides chrome and uses black on white", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");
    await page.emulateMedia({ media: "print", colorScheme: "dark" });

    await expect(page.getByRole("banner")).toBeHidden();
    await expect(page.getByRole("contentinfo")).toBeHidden();
    await expect(page.locator("body")).toHaveCSS(
      "background-color",
      "rgb(255, 255, 255)",
    );
  });
});
