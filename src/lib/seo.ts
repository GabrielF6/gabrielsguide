import { getCategory, siteConfig } from "@/config/site";
import type { Post } from "@/lib/posts";
import { absoluteUrl, categoryPath, postPath } from "@/lib/url";

type JsonLd = Record<string, unknown>;

/** Serializa JSON-LD com segurança para <script> (evita fechar a tag com "</"). */
export function serializeJsonLd(data: JsonLd | JsonLd[]): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function websiteJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    description: siteConfig.description,
    url: absoluteUrl("/"),
    inLanguage: siteConfig.language,
  };
}

export function articleJsonLd(post: Post): JsonLd {
  const url = absoluteUrl(postPath(post.slug));
  const data: JsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    inLanguage: siteConfig.language,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    author: { "@type": "Person", name: siteConfig.author.name },
    publisher: { "@type": "Organization", name: siteConfig.name, url: absoluteUrl("/") },
    keywords: post.tags.join(", "),
  };
  if (post.cover) data.image = absoluteUrl(post.cover);
  if (post.work) {
    data.about = {
      "@type": post.work.type === "filme" ? "Movie" : "TVSeries",
      name: post.work.title,
      ...(post.work.year ? { datePublished: String(post.work.year) } : {}),
    };
  }
  return data;
}

export function breadcrumbJsonLd(post: Post): JsonLd {
  const category = getCategory(post.category);
  const items = [
    { name: "Início", url: absoluteUrl("/") },
    ...(category ? [{ name: category.name, url: absoluteUrl(categoryPath(category.slug)) }] : []),
    { name: post.title, url: absoluteUrl(postPath(post.slug)) },
  ];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
