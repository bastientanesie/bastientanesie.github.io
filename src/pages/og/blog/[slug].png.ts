import { getPostOgImage, postPaths } from "../../../lib/entry-routes";

export const getStaticPaths = () => postPaths("en");

export const GET = getPostOgImage;
