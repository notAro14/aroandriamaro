import GhostContentAPI from "@tryghost/content-api";
import { GHOST_API_URL, GHOST_CONTENT_API_KEY } from "astro:env/server";

const ghost = new GhostContentAPI({
  url: GHOST_API_URL,
  key: GHOST_CONTENT_API_KEY,
  version: "v5.0",
});

// Tag interne #perso : sépare les articles de ce site de ceux de cosyreader.com
const PERSO_FILTER = "tag:hash-perso";

export async function getGhostPosts() {
  return ghost.posts.browse({
    filter: PERSO_FILTER,
    limit: "all",
    order: "published_at DESC",
  });
}
