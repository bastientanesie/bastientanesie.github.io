import { getPostOgImage, postPaths } from "../../../../lib/entry-routes";

export const getStaticPaths = () => postPaths("fr");

export const GET = getPostOgImage;
