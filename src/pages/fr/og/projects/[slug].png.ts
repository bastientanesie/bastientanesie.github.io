import { getProjectOgImage, projectPaths } from "../../../../lib/entry-routes";

export const getStaticPaths = () => projectPaths("fr");

export const GET = getProjectOgImage;
