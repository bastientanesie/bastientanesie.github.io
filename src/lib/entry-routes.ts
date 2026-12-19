import type { APIRoute } from "astro";
import { blogText } from "../i18n/blog-text";
import type { Locale } from "../i18n/locale";
import { projectsText } from "../i18n/projects-text";
import { ogImageResponse } from "./og-image";
import { getPublishedPosts, postTagsOf, type Post } from "./posts";
import { getPublishedProjects, projectTagsOf, type Project } from "./projects";
import { SITE_NAME } from "./seo";

export async function postPaths(locale: Locale) {
  const posts = await getPublishedPosts(locale);
  return posts.map((post) => ({
    params: { slug: post.slug },
    props: { post },
  }));
}

export async function projectPaths(locale: Locale) {
  const projects = await getPublishedProjects(locale);
  return projects.map((project) => ({
    params: { slug: project.slug },
    props: { project },
  }));
}

export async function postTagPaths(locale: Locale) {
  const posts = await getPublishedPosts(locale);
  return tagPaths(posts.flatMap(postTagsOf));
}

export async function projectTagPaths(locale: Locale) {
  const projects = await getPublishedProjects(locale);
  return tagPaths(projects.flatMap(projectTagsOf));
}

function tagPaths<Tag extends string>(tags: Tag[]) {
  return [...new Set(tags)].map((tag) => ({ params: { tag }, props: { tag } }));
}

export const getPostOgImage: APIRoute<{ post: Post }> = ({ props }) =>
  ogImageResponse({
    title: props.post.data.title,
    eyebrow: blogText[props.post.locale].ogEyebrow,
    siteName: SITE_NAME,
  });

export const getProjectOgImage: APIRoute<{ project: Project }> = ({ props }) =>
  ogImageResponse({
    title: props.project.data.title,
    eyebrow: projectsText[props.project.locale].ogEyebrow,
    siteName: SITE_NAME,
  });
