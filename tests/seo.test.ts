import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { siteConfig } from "@/config/site";
import type { Post } from "@/lib/posts";
import { articleJsonLd, breadcrumbJsonLd, serializeJsonLd, websiteJsonLd } from "@/lib/seo";
import { absoluteUrl } from "@/lib/url";

const post: Post = {
  slug: "filme-x-final-explicado",
  title: "Filme X: final explicado",
  description: "O final de Filme X",
  date: "2026-01-01",
  updated: "2026-02-01",
  category: "final-explicado",
  tags: ["terror", "a24"],
  content: "",
  readingMinutes: 3,
  work: { title: "Filme X", type: "filme", year: 2025 },
};

describe("absoluteUrl", () => {
  it("junta base e caminho sem barras duplicadas", () => {
    expect(absoluteUrl("/posts/a", "https://exemplo.com/")).toBe("https://exemplo.com/posts/a");
    expect(absoluteUrl("/", "https://exemplo.com")).toBe("https://exemplo.com/");
  });
});

describe("JSON-LD", () => {
  it("gera BlogPosting com a obra como Movie", () => {
    const data = articleJsonLd(post);
    expect(data["@type"]).toBe("BlogPosting");
    expect(data.dateModified).toBe("2026-02-01");
    expect(data.about).toEqual({ "@type": "Movie", name: "Filme X", datePublished: "2025" });
    expect(data.url).toBe(`${siteConfig.url}/posts/filme-x-final-explicado`);
  });

  it("usa TVSeries para séries", () => {
    const data = articleJsonLd({ ...post, work: { title: "Série", type: "serie" } });
    expect((data.about as { "@type": string })["@type"]).toBe("TVSeries");
  });

  it("gera breadcrumb com categoria", () => {
    const items = breadcrumbJsonLd(post).itemListElement as { name: string; position: number }[];
    expect(items.map((i) => i.name)).toEqual(["Início", "Final explicado", post.title]);
    expect(items[2].position).toBe(3);
  });

  it("usa o nome do site da config", () => {
    expect(websiteJsonLd().name).toBe(siteConfig.name);
  });

  it("escapa < para não fechar a tag script", () => {
    expect(serializeJsonLd({ x: "</script>" })).not.toContain("</script>");
  });
});

describe("sitemap", () => {
  it("inclui home, categorias e posts publicados", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls).toContain(absoluteUrl("/"));
    expect(urls).toContain(absoluteUrl("/categoria/final-explicado"));
    expect(urls).toContain(absoluteUrl("/posts/exemplo-final-explicado"));
  });
});
