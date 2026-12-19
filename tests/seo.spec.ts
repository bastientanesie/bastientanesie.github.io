import { expect, test, type Page } from "@playwright/test";

async function readJsonLdGraph(page: Page) {
  const json = await page
    .locator('script[type="application/ld+json"]')
    .textContent();
  const parsed = JSON.parse(json ?? "") as {
    "@graph": { "@type": string; inLanguage?: string }[];
  };
  return parsed["@graph"];
}

const pages = [
  { path: "/", type: "ProfilePage" },
  { path: "/blog/", type: "CollectionPage" },
  { path: "/blog/tags/web/", type: "CollectionPage" },
  { path: "/projects/", type: "CollectionPage" },
  { path: "/blog/tags/", type: "CollectionPage" },
  { path: "/projects/tags/", type: "CollectionPage" },
  { path: "/blog/hello-world/", type: "WebPage" },
  { path: "/projects/sample-project/", type: "WebPage" },
];

test.describe("page titles", () => {
  test("suffix the site name on inner pages only in <title>", async ({
    page,
  }) => {
    await page.goto("/projects/sample-project/");

    await expect(page).toHaveTitle("Sample project | Bastien Tanésie");
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
      "content",
      "Sample project",
    );
  });

  test("home leads with the site name and is not suffixed", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(page).toHaveTitle(
      "Bastien Tanésie — Laravel & Vue.js Lead Developer",
    );
  });
});

test.describe("home page metadata", () => {
  test("describes an FAQPage in its JSON-LD graph", async ({ page }) => {
    await page.goto("/");

    const types = (await readJsonLdGraph(page)).map((node) => node["@type"]);

    expect(types).toContain("FAQPage");
  });
});

test.describe("page metadata", () => {
  for (const { path, type } of pages) {
    test(`${path} has title, description, canonical and a JSON-LD graph`, async ({
      page,
    }) => {
      await page.goto(path);

      await expect(page).toHaveTitle(/.+/);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute(
        "content",
        /.+/,
      );
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        `https://bastien.tanesie.fr${path}`,
      );
      const types = (await readJsonLdGraph(page)).map((node) => node["@type"]);
      expect(types).toEqual(
        expect.arrayContaining(["Person", "WebSite", type]),
      );
    });
  }

  test("a Post adds a BlogPosting node", async ({ page }) => {
    await page.goto("/blog/hello-world/");

    const types = (await readJsonLdGraph(page)).map((node) => node["@type"]);
    expect(types).toContain("BlogPosting");
  });

  test("a Project adds a CreativeWork node", async ({ page }) => {
    await page.goto("/projects/sample-project/");

    const types = (await readJsonLdGraph(page)).map((node) => node["@type"]);
    expect(types).toContain("CreativeWork");
  });

  test("the 404 page is noindex without JSON-LD or canonical", async ({
    page,
  }) => {
    await page.goto("/404.html");

    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      "noindex",
    );
    await expect(
      page.locator('script[type="application/ld+json"]'),
    ).toHaveCount(0);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
  });

  for (const { path, feed } of [
    { path: "/", feed: "/rss.xml" },
    { path: "/blog/hello-world/", feed: "/rss.xml" },
    { path: "/fr/mentions-legales/", feed: "/fr/rss.xml" },
    { path: "/fr/blog/bonjour-le-monde/", feed: "/fr/rss.xml" },
  ]) {
    test(`${path} advertises the RSS feed of its language`, async ({
      page,
    }) => {
      await page.goto(path);

      await expect(
        page.locator('link[rel="alternate"][type="application/rss+xml"]'),
      ).toHaveAttribute("href", feed);
    });
  }
});

test.describe("language versions", () => {
  const site = "https://bastien.tanesie.fr";
  const pagePairs = [
    { en: "/", fr: "/fr/" },
    { en: "/legal/", fr: "/fr/mentions-legales/" },
    { en: "/credits/", fr: "/fr/credits/" },
    { en: "/how-i-work/", fr: "/fr/ma-facon-de-travailler/" },
    { en: "/blog/", fr: "/fr/blog/" },
    { en: "/blog/hello-world/", fr: "/fr/blog/bonjour-le-monde/" },
    { en: "/blog/tags/", fr: "/fr/blog/tags/" },
    { en: "/blog/tags/web/", fr: "/fr/blog/tags/web/" },
    { en: "/projects/", fr: "/fr/projets/" },
    { en: "/projects/sample-project/", fr: "/fr/projets/exemple-de-projet/" },
    { en: "/projects/tags/", fr: "/fr/projets/tags/" },
    { en: "/projects/tags/web/", fr: "/fr/projets/tags/web/" },
  ];
  const versions = pagePairs.flatMap((pair) => [
    { path: pair.en, locale: "en", ogLocale: "en_US", pair },
    { path: pair.fr, locale: "fr", ogLocale: "fr_FR", pair },
  ]);

  for (const { path, locale, ogLocale, pair } of versions) {
    test(`${path} declares its language, its canonical and both versions`, async ({
      page,
    }) => {
      await page.goto(path);

      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute(
        "content",
        ogLocale,
      );
      const languages = (await readJsonLdGraph(page)).flatMap(
        ({ inLanguage }) => inLanguage ?? [],
      );
      expect(new Set(languages)).toEqual(new Set([locale]));
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        `${site}${path}`,
      );
      const alternates = await page
        .locator("head link[hreflang]")
        .evaluateAll((links) =>
          links.map((link) => [
            link.getAttribute("rel"),
            link.getAttribute("hreflang"),
            link.getAttribute("href"),
          ]),
        );
      expect(alternates).toEqual([
        ["alternate", "en", `${site}${pair.en}`],
        ["alternate", "fr", `${site}${pair.fr}`],
        ["alternate", "x-default", `${site}${pair.en}`],
      ]);
    });
  }

  for (const { path, headline, keywords, locale } of [
    {
      path: "/blog/hello-world/",
      headline: "Hello, world",
      keywords: ["Web", "Tooling"],
      locale: "en",
    },
    {
      path: "/fr/blog/bonjour-le-monde/",
      headline: "Bonjour le monde",
      keywords: ["Web", "Outillage"],
      locale: "fr",
    },
  ]) {
    test(`${path} describes the Post in its own language`, async ({ page }) => {
      await page.goto(path);

      const posting = (await readJsonLdGraph(page)).find(
        (node) => node["@type"] === "BlogPosting",
      );
      expect(posting).toMatchObject({
        "@id": `${site}${path}#article`,
        mainEntityOfPage: { "@id": `${site}${path}#webpage` },
        headline,
        keywords,
        inLanguage: locale,
      });
    });
  }

  for (const { path, name, keywords, locale } of [
    {
      path: "/projects/sample-project/",
      name: "Sample project",
      keywords: ["Web", "Backend", "Project Management"],
      locale: "en",
    },
    {
      path: "/fr/projets/exemple-de-projet/",
      name: "Exemple de projet",
      keywords: ["Web", "Backend", "Gestion de projet"],
      locale: "fr",
    },
  ]) {
    test(`${path} describes the Project in its own language`, async ({
      page,
    }) => {
      await page.goto(path);

      const work = (await readJsonLdGraph(page)).find(
        (node) => node["@type"] === "CreativeWork",
      );
      expect(work).toMatchObject({
        "@id": `${site}${path}#project`,
        mainEntityOfPage: { "@id": `${site}${path}#webpage` },
        name,
        keywords,
        inLanguage: locale,
      });
    });
  }

  test("a page without equivalent declares no alternate version", async ({
    page,
  }) => {
    await page.goto("/404.html");

    await expect(page.locator("head link[hreflang]")).toHaveCount(0);
  });

  test("sitemap lists the French page without hreflang", async ({
    request,
  }) => {
    const sitemap = await (await request.get("/sitemap-0.xml")).text();

    expect(sitemap).toContain(`<loc>${site}/fr/mentions-legales/</loc>`);
    expect(sitemap).not.toContain("hreflang");
  });
});

test.describe("generated files", () => {
  test("robots.txt allows crawling and points to the sitemap", async ({
    request,
  }) => {
    const body = await (await request.get("/robots.txt")).text();

    expect(body).toContain("User-agent: *");
    expect(body).toContain(
      "Sitemap: https://bastien.tanesie.fr/sitemap-index.xml",
    );
  });

  test("sitemap lists published pages only", async ({ request }) => {
    const index = await (await request.get("/sitemap-index.xml")).text();
    expect(index).toContain("sitemap-0.xml");

    const sitemap = await (await request.get("/sitemap-0.xml")).text();
    expect(sitemap).toContain("https://bastien.tanesie.fr/blog/hello-world/");
    expect(sitemap).not.toContain("unpublished-draft");
    expect(sitemap).not.toContain("unpublished-project");
    expect(sitemap).not.toContain("/404");
  });

  test("llms.txt describes the site and lists published content", async ({
    request,
  }) => {
    const body = await (await request.get("/llms.txt")).text();

    expect(body).toMatch(/^# Bastien Tanésie/);
    expect(body).toContain("https://bastien.tanesie.fr/blog/hello-world/");
    expect(body).toContain(
      "https://bastien.tanesie.fr/projects/sample-project/",
    );
    expect(body).not.toContain("unpublished");
  });

  test("llms.txt leads to the French pages, Projects and Posts", async ({
    request,
  }) => {
    const body = await (await request.get("/llms.txt")).text();

    expect(body).not.toContain("English only");
    expect(body).toContain("Published in English and French.");
    const french = body
      .split("\n## ")
      .find((s) => s.startsWith("French version"));
    for (const link of [
      "[Accueil](https://bastien.tanesie.fr/fr/)",
      "[Ma façon de travailler](https://bastien.tanesie.fr/fr/ma-facon-de-travailler/)",
      "[Projets](https://bastien.tanesie.fr/fr/projets/)",
      "[Blog](https://bastien.tanesie.fr/fr/blog/)",
      "[Exemple de projet](https://bastien.tanesie.fr/fr/projets/exemple-de-projet/)",
      "[Bonjour le monde](https://bastien.tanesie.fr/fr/blog/bonjour-le-monde/)",
    ]) {
      expect(french).toContain(link);
    }
  });

  test("humans.txt gives both languages of the site", async ({ request }) => {
    const body = await (await request.get("/humans.txt")).text();

    expect(body).toContain("Language: English, French");
  });

  test("humans.txt credits the author", async ({ request }) => {
    const body = await (await request.get("/humans.txt")).text();

    expect(body).toContain("Author: Bastien Tanésie");
  });

  test("RSS feed carries summaries of published Posts", async ({ request }) => {
    const response = await request.get("/rss.xml");
    const body = await response.text();

    expect(response.headers()["content-type"]).toContain("xml");
    expect(body).toContain("<title>Hello, world</title>");
    expect(body).toContain(
      "<description>A sample Post that exercises the Post pipeline.</description>",
    );
    expect(body).toContain("<language>en</language>");
    expect(body).not.toContain("unpublished-draft");
    expect(body).not.toContain("content:encoded");
    expect(body).not.toContain("/fr/");
  });

  test("French RSS feed carries the published Posts in French", async ({
    request,
  }) => {
    const response = await request.get("/fr/rss.xml");
    const body = await response.text();

    expect(response.headers()["content-type"]).toContain("xml");
    expect(body).toContain("<language>fr</language>");
    expect(body).toContain("<title>Bonjour le monde</title>");
    expect(body).toContain(
      "<description>Un exemple de Post qui met à l’épreuve la chaîne de publication.</description>",
    );
    expect(body).toContain(
      "<link>https://bastien.tanesie.fr/fr/blog/bonjour-le-monde/</link>",
    );
    expect(body).toContain("<category>Outillage</category>");
    expect(body).not.toContain("Hello, world");
    expect(body.match(/<item>/g)).toHaveLength(2);
  });
});

test.describe("Open Graph images", () => {
  const cases = [
    { path: "/blog/hello-world/", image: "/og/blog/hello-world.png" },
    {
      path: "/projects/sample-project/",
      image: "/og/projects/sample-project.png",
    },
    {
      path: "/fr/blog/bonjour-le-monde/",
      image: "/fr/og/blog/bonjour-le-monde.png",
    },
    {
      path: "/fr/projets/exemple-de-projet/",
      image: "/fr/og/projects/exemple-de-projet.png",
    },
  ];

  for (const { path, image } of cases) {
    test(`${path} references its own generated image`, async ({
      page,
      request,
    }) => {
      await page.goto(path);

      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
        "content",
        `https://bastien.tanesie.fr${image}`,
      );
      await expect(
        page.locator('meta[property="og:image:width"]'),
      ).toHaveAttribute("content", "1200");
      await expect(
        page.locator('meta[property="og:image:height"]'),
      ).toHaveAttribute("content", "630");
      await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
        "content",
        "summary_large_image",
      );
      const response = await request.get(image);
      expect(response.headers()["content-type"]).toBe("image/png");
    });
  }

  test("social tags use a valid locale and mirror title and description", async ({
    page,
  }) => {
    await page.goto("/projects/sample-project/");

    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute(
      "content",
      "en_US",
    );
    await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute(
      "content",
      "Sample project",
    );
    const pairs = [
      ["twitter:title", "og:title"],
      ["twitter:description", "og:description"],
    ] as const;
    for (const [twitter, og] of pairs) {
      const expected = await page
        .locator(`meta[property="${og}"]`)
        .getAttribute("content");
      await expect(page.locator(`meta[name="${twitter}"]`)).toHaveAttribute(
        "content",
        expected ?? "",
      );
    }
  });

  test("a Post is an article and other pages are websites", async ({
    page,
  }) => {
    await page.goto("/blog/hello-world/");
    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute(
      "content",
      "article",
    );

    await page.goto("/legal/");
    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute(
      "content",
      "website",
    );
  });

  test("other pages reference the default image of their language", async ({
    page,
    request,
  }) => {
    const servedImages: Buffer[] = [];
    for (const path of ["/legal/", "/fr/mentions-legales/"]) {
      await page.goto(path);

      const content = await page
        .locator('meta[property="og:image"]')
        .getAttribute("content");
      expect(content).toMatch(
        /^https:\/\/bastien\.tanesie\.fr\/_astro\/.+\.png$/,
      );
      const response = await request.get(new URL(content ?? "").pathname);
      expect(response.headers()["content-type"]).toBe("image/png");
      servedImages.push(await response.body());
    }
    const [english, french] = servedImages;
    expect(english?.equals(french ?? Buffer.alloc(0))).toBe(false);
  });
});
