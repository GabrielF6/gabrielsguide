import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import remarkGfm from "remark-gfm";
import { mdxComponents } from "@/components/mdx-components";
import { siteConfig } from "@/config/site";
import remarkAdSlots from "@/lib/remark-ad-slots";

export async function compileMdx(source: string, { ads = true }: { ads?: boolean } = {}) {
  const remarkPlugins: NonNullable<Parameters<typeof evaluate>[1]["remarkPlugins"]> = [remarkGfm];
  if (ads) {
    remarkPlugins.push([
      remarkAdSlots,
      { every: siteConfig.ads.everyParagraphs, max: siteConfig.ads.maxPerPost },
    ]);
  }
  const { default: Content } = await evaluate(source, { ...runtime, remarkPlugins });
  return Content;
}

/** Server Component que compila e renderiza o MDX de um post. */
export async function MdxContent({ source, ads = true }: { source: string; ads?: boolean }) {
  const Content = await compileMdx(source, { ads });
  return <Content components={mdxComponents} />;
}
