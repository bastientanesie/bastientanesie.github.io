import type { APIRoute } from "astro";
import { rssFeedResponse } from "../lib/rss-feed";

export const GET: APIRoute = ({ site }) => rssFeedResponse("en", site);
