import type { Page } from "@playwright/test";

export const switcherLink = (page: Page, name: string) =>
  page
    .getByRole("banner")
    .getByRole("navigation", { name: /^(Language|Langue)$/ })
    .getByRole("link", { name });

export const storedEntries = (page: Page) =>
  page.evaluate(() => Object.entries(localStorage));
