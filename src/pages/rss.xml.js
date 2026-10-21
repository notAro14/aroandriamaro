import rss from "@astrojs/rss";
import { getAllPosts } from "../lib/blog";

export async function GET(context) {
  const posts = await getAllPosts();
  return rss({
    stylesheet: "/styles/rss.xsl",
    xmlns: { atom: "http://www.w3.org/2005/Atom" },
    title: "Aro Andriamaro | Blog",
    description: "La tech, les jeux vidéo et d'autres trucs, par un dév TypeScript full stack à Lyon.",
    site: context.site,
    items: posts.map((post) => ({
      title: post.title,
      pubDate: post.pubDate,
      description: post.excerpt,
      link: post.href,
    })),
    customData: `<atom:link href="${new URL("rss.xml", context.site)}" rel="self" type="application/rss+xml"/><language>fr</language>`,
  });
}
