import { siteConfig } from "@/config/site";

const ASIN_RE = /^[A-Z0-9]{10}$/;

export function isValidAsin(asin: string): boolean {
  return ASIN_RE.test(asin);
}

/** Monta o link de afiliado da Amazon para um ASIN. */
export function amazonProductUrl(
  asin: string,
  tag: string = siteConfig.amazon.tag,
  domain: string = siteConfig.amazon.domain,
): string {
  const id = asin.trim().toUpperCase();
  if (!isValidAsin(id)) {
    throw new Error(`ASIN inválido: "${asin}"`);
  }
  const url = new URL(`https://${domain}/dp/${id}`);
  if (tag) url.searchParams.set("tag", tag);
  return url.toString();
}
