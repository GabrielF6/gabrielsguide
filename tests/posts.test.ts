import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  formatDate,
  getAllPosts,
  getPostBySlug,
  getPostsByCategory,
  getRelatedPosts,
  parsePost,
  readingMinutes,
} from "@/lib/posts";

const dir = path.join(__dirname, "fixtures", "posts");

describe("posts", () => {
  it("lista posts publicados do mais novo para o mais antigo, sem rascunhos", () => {
    const posts = getAllPosts({ dir, includeDrafts: false });
    expect(posts.map((p) => p.slug)).toEqual(["post-novo", "post-antigo"]);
  });

  it("inclui rascunhos quando pedido", () => {
    expect(getAllPosts({ dir, includeDrafts: true })).toHaveLength(3);
  });

  it("normaliza datas e frontmatter", () => {
    const post = getPostBySlug("post-antigo", { dir, includeDrafts: false })!;
    expect(post.date).toBe("2025-01-15");
    expect(post.updated).toBe("2026-01-01");
    expect(post.work).toEqual({ title: "Filme X", type: "filme", year: 2024 });
    expect(post.content.trim()).toBe("Texto do post antigo.");
  });

  it("filtra por categoria", () => {
    expect(getPostsByCategory("onde-assistir", { dir }).map((p) => p.slug)).toEqual(["post-antigo"]);
  });

  it("encontra posts relacionados por tags", () => {
    const post = getPostBySlug("post-novo", { dir })!;
    expect(getRelatedPosts(post, 3, { dir, includeDrafts: false }).map((p) => p.slug)).toEqual(["post-antigo"]);
  });

  it("rejeita frontmatter inválido", () => {
    expect(() => parsePost("x", "---\ntitle: X\n---\n")).toThrow(/description/);
    expect(() =>
      parsePost("x", "---\ntitle: X\ndescription: D\ndate: 2026-01-01\ncategory: nada\n---\n"),
    ).toThrow(/categoria desconhecida/);
    expect(() =>
      parsePost("Slug Ruim", "---\ntitle: X\ndescription: D\ndate: 2026-01-01\ncategory: listas\n---\n"),
    ).toThrow(/Slug inválido/);
  });

  it("calcula tempo de leitura (mínimo 1 min)", () => {
    expect(readingMinutes("uma palavra")).toBe(1);
    expect(readingMinutes(Array(600).fill("x").join(" "))).toBe(3);
  });

  it("formata datas em pt-BR", () => {
    expect(formatDate("2026-12-01")).toBe("1 de dezembro de 2026");
  });

  it("os posts reais em content/posts são válidos", () => {
    expect(() => getAllPosts({ includeDrafts: true })).not.toThrow();
  });
});
