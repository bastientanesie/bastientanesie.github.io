import { getProjectOgImage, projectPaths } from "../../../lib/entry-routes";

export const getStaticPaths = () => projectPaths("en");

export const GET = getProjectOgImage;
