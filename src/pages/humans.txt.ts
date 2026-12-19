import type { APIRoute } from "astro";
import { profiles } from "../data/site";
import { SITE_NAME, textResponse } from "../lib/seo";

export const GET: APIRoute = () => {
  const contacts = profiles
    .map(({ label, href }) => `${label}: ${href}`)
    .join("\n");
  const body = `/* TEAM */
Author: ${SITE_NAME}
${contacts}

/* SITE */
Language: English, French
Standards: HTML5, CSS3
Components: Astro, Tailwind CSS, Alpine.js
`;
  return textResponse(body);
};
