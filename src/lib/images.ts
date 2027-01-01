import type { ImageMetadata } from "astro";

const files = import.meta.glob<{ default: ImageMetadata }>("../assets/projects/**/*.{png,jpg,jpeg,webp}");

/** Load a screenshot by its path under src/assets/projects. Fails the build if it does not exist. */
export async function projectImage(path: string): Promise<ImageMetadata> {
  const load = files[`../assets/projects/${path}`];
  if (!load) throw new Error(`Project image not found: src/assets/projects/${path}`);
  return (await load()).default;
}

/** Full-screen Mac screenshots (3456x2234) have a black menu bar strip on top that is cropped in CSS. */
export const hasMenuBar = (image: ImageMetadata) => image.width === 3456 && image.height === 2234;
