import type { APIContext } from "astro";
import { nav } from "../data/site";
import { getArchives, getPosts, getProjects, postUrl, projectUrl } from "../lib/content";

export const GET = async ({ site }: APIContext) => {
  const paths = [
    ...nav.map((item) => item.href),
    ...(await getProjects()).map(projectUrl),
    ...(await getPosts()).map(postUrl),
    ...(await getArchives()).map((archive) => archive.url),
  ];
  const urls = paths.map((path) => `<url><loc>${new URL(path, site)}</loc></url>`).join("\n");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { "Content-Type": "application/xml" },
  });
};
