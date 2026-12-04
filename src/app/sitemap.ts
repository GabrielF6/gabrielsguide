export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { categories } from "@/config/site";
import { getAllPosts } from "@/lib/posts";
import { absoluteUrl, categoryPath, postPath } from "@/lib/url";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts({ includeDrafts: false });
  const latest = posts[0]?.updated ?? posts[0]?.date;
  return [
    { url: absoluteUrl("/"), lastModified: latest, changeFrequency: "daily", priority: 1 },
    ...categories.map((c) => ({
      url: absoluteUrl(categoryPath(c.slug)),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    ...posts.map((p) => ({
      url: absoluteUrl(postPath(p.slug)),
      lastModified: p.updated ?? p.date,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
