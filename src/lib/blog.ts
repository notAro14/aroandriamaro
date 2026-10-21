import { getCollection } from "astro:content";
import { getGhostPosts } from "./ghost";

export type BlogPost = {
  title: string;
  excerpt: string;
  pubDate: Date;
  href: string;
};

// Articles Ghost (/blog/<slug>/) et articles MDX locaux (/posts/<id>/), du plus récent au plus ancien
export async function getAllPosts(): Promise<BlogPost[]> {
  const [ghostPosts, localPosts] = await Promise.all([
    getGhostPosts(),
    getCollection("posts"),
  ]);

  return [
    ...ghostPosts.map((post) => ({
      title: post.title ?? "",
      excerpt: post.custom_excerpt ?? post.excerpt ?? "",
      pubDate: new Date(post.published_at ?? ""),
      href: `/blog/${post.slug}/`,
    })),
    ...localPosts.map((post) => ({
      title: post.data.title,
      excerpt: post.data.description,
      pubDate: post.data.pubDate,
      href: `/posts/${post.id}/`,
    })),
  ].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());
}

export function readingTime(text: string): number {
  return Math.max(1, Math.round(text.split(/\s+/).length / 200));
}
