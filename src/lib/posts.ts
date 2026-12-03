import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { categories, type CategorySlug } from "@/config/site";

export const POSTS_DIR = path.join(process.cwd(), "content", "posts");

export type WorkType = "filme" | "serie";

export type PostFrontmatter = {
  title: string;
  description: string;
  date: string;
  updated?: string;
  category: CategorySlug;
  tags: string[];
  cover?: string;
  coverAlt?: string;
  draft?: boolean;
  /** Obra (filme/série) sobre a qual o post fala. Usada no JSON-LD. */
  work?: {
    title: string;
    type: WorkType;
    year?: number;
  };
};

export type Post = PostFrontmatter & {
  slug: string;
  content: string;
  readingMinutes: number;
};

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const categorySlugs = new Set<string>(categories.map((c) => c.slug));

function toIsoDate(value: unknown, field: string, file: string): string {
  const d = value instanceof Date ? value : new Date(String(value));
  if (Number.isNaN(d.getTime())) {
    throw new Error(`${file}: campo "${field}" não é uma data válida`);
  }
  return d.toISOString().slice(0, 10);
}

export function readingMinutes(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

/** Valida e normaliza o frontmatter. Lança erro com o nome do arquivo se algo faltar. */
export function parseFrontmatter(data: Record<string, unknown>, file: string): PostFrontmatter {
  for (const field of ["title", "description", "date", "category"]) {
    if (!data[field]) throw new Error(`${file}: campo obrigatório "${field}" ausente`);
  }
  const category = String(data.category);
  if (!categorySlugs.has(category)) {
    throw new Error(`${file}: categoria desconhecida "${category}"`);
  }
  const work = data.work as PostFrontmatter["work"] | undefined;
  if (work && work.type !== "filme" && work.type !== "serie") {
    throw new Error(`${file}: work.type deve ser "filme" ou "serie"`);
  }
  return {
    title: String(data.title),
    description: String(data.description),
    date: toIsoDate(data.date, "date", file),
    updated: data.updated ? toIsoDate(data.updated, "updated", file) : undefined,
    category: category as CategorySlug,
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    cover: data.cover ? String(data.cover) : undefined,
    coverAlt: data.coverAlt ? String(data.coverAlt) : undefined,
    draft: Boolean(data.draft),
    work,
  };
}

export function parsePost(slug: string, raw: string): Post {
  if (!SLUG_RE.test(slug)) {
    throw new Error(`Slug inválido "${slug}": use letras minúsculas, números e hífens`);
  }
  const { data, content } = matter(raw);
  return {
    ...parseFrontmatter(data, `${slug}.mdx`),
    slug,
    content,
    readingMinutes: readingMinutes(content),
  };
}

type Options = { dir?: string; includeDrafts?: boolean };

function includeDraftsDefault() {
  return process.env.NODE_ENV === "development";
}

export function getAllPosts({ dir = POSTS_DIR, includeDrafts = includeDraftsDefault() }: Options = {}): Post[] {
  if (!fs.existsSync(/*turbopackIgnore: true*/ dir)) return [];
  return fs
    .readdirSync(/*turbopackIgnore: true*/ dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => parsePost(f.replace(/\.mdx$/, ""), fs.readFileSync(path.join(/*turbopackIgnore: true*/ dir, f), "utf8")))
    .filter((p) => includeDrafts || !p.draft)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug.localeCompare(b.slug)));
}

export function getPostBySlug(slug: string, options: Options = {}): Post | undefined {
  return getAllPosts(options).find((p) => p.slug === slug);
}

export function getPostsByCategory(category: string, options: Options = {}): Post[] {
  return getAllPosts(options).filter((p) => p.category === category);
}

export function getRelatedPosts(post: Post, limit = 3, options: Options = {}): Post[] {
  const tags = new Set(post.tags);
  return getAllPosts(options)
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({
      p,
      score: p.tags.filter((t) => tags.has(t)).length + (p.category === post.category ? 1 : 0),
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.p);
}

export function formatDate(iso: string, locale = "pt-BR"): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
