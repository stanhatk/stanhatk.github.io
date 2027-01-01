import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { site } from "../data/site";
import { getPosts, postUrl } from "../lib/content";

export const GET = async (context: APIContext) =>
  rss({
    title: `${site.name}: Journal`,
    description: "Coding, programming and nomad life.",
    site: context.site!,
    items: (await getPosts()).map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: postUrl(post),
      categories: post.data.tags,
    })),
  });
