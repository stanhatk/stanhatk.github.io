import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"posts">;
export type Project = CollectionEntry<"projects">;

export const getProjects = async () => (await getCollection("projects", (p) => !p.data.draft)).sort((a, b) => a.data.order - b.data.order);

export const getPosts = async () => (await getCollection("posts", (p) => !p.data.draft)).sort((a, b) => +b.data.date - +a.data.date);

export const postParams = (post: Post) => ({ year: post.id.slice(0, 4), slug: post.id.slice(11) });

export const postUrl = (post: Post) => {
  const { year, slug } = postParams(post);
  return `/blog/${year}/${slug}/`;
};

export const projectUrl = (project: Project) => `/projects/${project.id}/`;

export const unique = (values: string[]) => [...new Set(values)].sort();

export const formatDate = (date: Date) => date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** Archive pages that list posts, keyed by their URL. */
export const getArchives = async () => {
  const posts = await getPosts();
  return [
    ...unique(posts.map((p) => postParams(p).year)).map((year) => ({
      url: `/blog/${year}/`,
      title: `Posts from ${year}`,
      posts: posts.filter((p) => postParams(p).year === year),
    })),
    ...unique(posts.flatMap((p) => p.data.tags)).map((tag) => ({
      url: `/blog/tag/${tag}/`,
      title: `Posts tagged ${tag}`,
      posts: posts.filter((p) => p.data.tags.includes(tag)),
    })),
    ...unique(posts.flatMap((p) => p.data.categories)).map((category) => ({
      url: `/blog/category/${category}/`,
      title: `Posts in ${category}`,
      posts: posts.filter((p) => p.data.categories.includes(category)),
    })),
  ];
};
