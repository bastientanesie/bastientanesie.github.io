import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import {
  postTags,
  projectSkillTags,
  projectTags,
  projectTechTags,
  tagKeys,
} from "./data/tags";
import { folderIdFromEntry } from "./lib/folder-id";
import { MAX_LISTED_TAGS } from "./lib/listed-tags";

const contentDir = process.env.CONTENT_DIR ?? "./src/content";

const posts = defineCollection({
  loader: glob({
    pattern: "*/index.md",
    base: `${contentDir}/posts`,
    generateId: ({ entry }) => folderIdFromEntry("Post", entry),
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      description: z.string().min(1),
      publishedAt: z.coerce.date(),
      updatedAt: z.coerce.date().optional(),
      tags: z.array(z.enum(tagKeys(postTags))).min(1),
      cover: z.object({ image: image(), alt: z.string().min(1) }).optional(),
      aiAssisted: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

const postTranslations = defineCollection({
  loader: glob({
    pattern: "*/index.fr.md",
    base: `${contentDir}/posts`,
    generateId: ({ entry }) => folderIdFromEntry("Post", entry),
  }),
  schema: z.strictObject({
    title: z.string().min(1),
    description: z.string().min(1),
    slug: z.string(),
    cover: z.strictObject({ alt: z.string().min(1) }).optional(),
  }),
});

const YEAR_MONTH = /^\d{4}-(0[1-9]|1[0-2])$/;

const projects = defineCollection({
  loader: glob({
    pattern: "*/index.md",
    base: `${contentDir}/projects`,
    generateId: ({ entry }) => folderIdFromEntry("Project", entry),
  }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string().min(1),
        description: z.string().min(1),
        client: z.string().min(1),
        employer: z.string().min(1).optional(),
        role: z.string().min(1),
        startedAt: z.string().regex(YEAR_MONTH),
        endedAt: z.string().regex(YEAR_MONTH).optional(),
        techTags: z.array(z.enum(tagKeys(projectTechTags))).min(1),
        skillTags: z.array(z.enum(tagKeys(projectSkillTags))).min(1),
        listedTags: z
          .array(z.enum(tagKeys(projectTags)))
          .min(1)
          .max(MAX_LISTED_TAGS)
          .optional(),
        logo: z.object({ image: image(), alt: z.string().min(1) }),
        isFeatured: z.boolean().default(false),
        draft: z.boolean().default(false),
      })
      .refine(({ startedAt, endedAt }) => !endedAt || endedAt >= startedAt, {
        error: "endedAt must not be before startedAt",
        path: ["endedAt"],
      })
      .refine(
        ({ techTags, skillTags, listedTags = [] }) =>
          listedTags.every((tag) =>
            [...techTags, ...skillTags].some((ownTag) => ownTag === tag),
          ),
        {
          error: "listedTags must be Tech tags or Skill tags of the Project",
          path: ["listedTags"],
        },
      ),
});

const projectTranslations = defineCollection({
  loader: glob({
    pattern: "*/index.fr.md",
    base: `${contentDir}/projects`,
    generateId: ({ entry }) => folderIdFromEntry("Project", entry),
  }),
  schema: z.strictObject({
    title: z.string().min(1),
    description: z.string().min(1),
    slug: z.string(),
    role: z.string().min(1),
    logo: z.strictObject({ alt: z.string().min(1) }),
  }),
});

export const collections = {
  posts,
  postTranslations,
  projects,
  projectTranslations,
};
