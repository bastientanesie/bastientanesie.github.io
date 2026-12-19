import type { APIRoute, GetStaticPaths } from "astro";
import { blogText } from "../../../../i18n/blog-text";
import { ogImageResponse } from "../../../../lib/og-image";
import { getPublishedPosts, type Post } from "../../../../lib/posts";
import { SITE_NAME } from "../../../../lib/seo";

export const getStaticPaths = (async () => {
  const posts = await getPublishedPosts("fr");
  return posts.map((post) => ({
    params: { slug: post.slug },
    props: { post },
  }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<{ post: Post }> = ({ props }) =>
  ogImageResponse({
    title: props.post.data.title,
    eyebrow: blogText.fr.ogEyebrow,
    siteName: SITE_NAME,
  });
