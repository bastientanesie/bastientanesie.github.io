import type { APIRoute, GetStaticPaths } from "astro";
import { projectsText } from "../../../../i18n/projects-text";
import { ogImageResponse } from "../../../../lib/og-image";
import { getPublishedProjects, type Project } from "../../../../lib/projects";
import { SITE_NAME } from "../../../../lib/seo";

export const getStaticPaths = (async () => {
  const projects = await getPublishedProjects("fr");
  return projects.map((project) => ({
    params: { slug: project.slug },
    props: { project },
  }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<{ project: Project }> = ({ props }) =>
  ogImageResponse({
    title: props.project.data.title,
    eyebrow: projectsText.fr.ogEyebrow,
    siteName: SITE_NAME,
  });
