# Contributing

Issues and pull requests are welcome. The site content is published in English and French; the source code and the repository documentation are written in English.

## Setup

Docker with Compose and `make` are the only requirements. Run `make dev` to start, and `make check lint format-check test` before opening a pull request: CI runs the same targets.

## Commits

Use [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `docs:`, `test:`, `ci:`, `refactor:`, `chore:`. No tooling enforces it.

## Pull requests

- Keep them short and target `main`.
- Give the pull request a Conventional Commit title. Only squash merge is used, so the title becomes the commit message.
- Reference the issue it resolves with `Closes #N` in the description.
- Keep the `Co-Authored-By` trailer when an agent contributed.
- CI must be green: it is the safety net.

## Content

A Post or a Project is a folder in `src/content/` whose name (kebab-case) is its `id`. Schemas are validated at build time. Content used only by the end-to-end tests lives in `tests/fixtures/content/`, with the same layout; `make test` builds the site from it. Credit any third-party visual, tool or library in `src/data/credits.ts`.

A Project card shows up to five tags. Choose them with the optional `listedTags` field of `index.md`, among the `techTags` and `skillTags` of the Project; without it, the card shows the first five `techTags`.

### Translations

`index.md` holds the English original and every shared field. A Post or a Project also needs its Translation, `index.fr.md`, in the same folder: the French text and only the translated fields.

```yaml
title: "Titre en français"
description: "Description en français."
slug: titre-en-francais # last segment of the URL: /fr/blog/titre-en-francais/
cover: # only if index.md has a cover
  alt: "Texte alternatif en français"
```

A Project has no cover; it translates its role and the alternative text of its logo instead:

```yaml
title: "Titre en français"
description: "Description en français."
slug: titre-en-francais # last segment of the URL: /fr/projets/titre-en-francais/
role: "Rôle en français" # common job titles stay in English: Lead Developer
logo:
  alt: "Texte alternatif en français"
```

- The build fails if a published Post or Project has no `index.fr.md`. Drafts are exempt.
- The build fails if a `slug` is not kebab-case, is used twice among Posts or among Projects, or is `tags` (taken by the tag pages).
- `aiAssisted` covers both versions: set it to `true` in `index.md` when an agent translated the Post.
- When you change one version, update the other in the same pull request. Nothing checks this automatically.
- Interface text and tag labels exist in both languages (`src/i18n/`, `src/data/tags.ts`); `make check` fails if a translation is missing.

## Working method

The way issues are specified, implemented and reviewed is described in [docs/workflow.md](docs/workflow.md).

## License

By contributing, you agree that your code is licensed under [MIT](LICENSE) and your content under [CC BY-NC 4.0](LICENSE-CONTENT).
