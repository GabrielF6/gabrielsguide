import { siteConfig } from "@/config/site";

export function absoluteUrl(path = "/", base: string = siteConfig.url): string {
  const cleanBase = base.replace(/\/+$/, "");
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return cleanPath === "/" ? `${cleanBase}/` : `${cleanBase}${cleanPath}`;
}

export function postPath(slug: string) {
  return `/posts/${slug}`;
}

export function categoryPath(slug: string) {
  return `/categoria/${slug}`;
}
