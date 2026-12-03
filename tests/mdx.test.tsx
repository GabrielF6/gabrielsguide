import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { compileMdx } from "@/components/MdxContent";
import { mdxComponents } from "@/components/mdx-components";
import { siteConfig } from "@/config/site";

describe("MDX", () => {
  it("compila MDX com componentes e insere anúncios entre parágrafos", async () => {
    const paragraphs = Array.from({ length: siteConfig.ads.everyParagraphs + 1 }, (_, i) => `Parágrafo ${i + 1}.`);
    const source = `${paragraphs.join("\n\n")}\n\n<AmazonProduct asin="B0ABC12345" title="Livro" />`;
    const Content = await compileMdx(source);
    const html = renderToStaticMarkup(<Content components={mdxComponents} />);
    expect(html).toContain('data-ad-slot="in-article-1"');
    expect(html).toContain("Publicidade");
    expect(html).toContain("amazon.com.br/dp/B0ABC12345");
  });

  it("pode desligar os anúncios", async () => {
    const Content = await compileMdx("a\n\nb\n\nc\n\nd\n\ne\n\nf", { ads: false });
    expect(renderToStaticMarkup(<Content components={mdxComponents} />)).not.toContain("data-ad-slot");
  });
});
