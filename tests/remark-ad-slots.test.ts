import { describe, expect, it } from "vitest";
import { insertAdSlots } from "@/lib/remark-ad-slots";

const p = () => ({ type: "paragraph", children: [] });
const h = () => ({ type: "heading", children: [] });
const names = (tree: { children?: { type: string; name?: unknown }[] }) =>
  tree.children!.map((c) => (c.type === "mdxJsxFlowElement" ? `ad:${String(c.name)}` : c.type));

describe("insertAdSlots", () => {
  it("insere um anúncio a cada N parágrafos", () => {
    const tree = { type: "root", children: [p(), p(), h(), p(), p(), p()] };
    expect(insertAdSlots(tree, { every: 2, max: 5 })).toBe(2);
    expect(names(tree)).toEqual(["paragraph", "paragraph", "ad:AdSlot", "heading", "paragraph", "paragraph", "ad:AdSlot", "paragraph"]);
  });

  it("respeita o máximo", () => {
    const tree = { type: "root", children: Array.from({ length: 10 }, p) };
    expect(insertAdSlots(tree, { every: 1, max: 2 })).toBe(2);
  });

  it("não insere depois do último bloco", () => {
    const tree = { type: "root", children: [p(), p()] };
    expect(insertAdSlots(tree, { every: 2 })).toBe(0);
  });

  it("gera ids únicos", () => {
    const tree = { type: "root", children: [p(), p(), p()] };
    insertAdSlots(tree, { every: 1 });
    const ids = tree.children
      .filter((c) => c.type === "mdxJsxFlowElement")
      .map((c) => (c as unknown as { attributes: { value: string }[] }).attributes[0].value);
    expect(ids).toEqual(["in-article-1", "in-article-2"]);
  });
});
