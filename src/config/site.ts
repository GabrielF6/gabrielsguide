/**
 * Configuração central do site. Para trocar o nome/marca, altere só aqui.
 */

export type Category = {
  slug: string;
  name: string;
  description: string;
};

export const categories = [
  {
    slug: "final-explicado",
    name: "Final explicado",
    description: "O final de filmes e séries explicado, com e sem spoilers.",
  },
  {
    slug: "onde-assistir",
    name: "Onde assistir",
    description: "Em qual streaming assistir cada filme e série no Brasil.",
  },
  {
    slug: "listas",
    name: "Listas",
    description: "Seleções e rankings de filmes e séries.",
  },
] as const satisfies readonly Category[];

export type CategorySlug = (typeof categories)[number]["slug"];

function trimSlash(url: string) {
  return url.replace(/\/+$/, "");
}

export const siteConfig = {
  name: "Gabriel's Guide",
  shortName: "Gabriel's Guide",
  tagline: "Finais explicados e onde assistir",
  description:
    "Finais de filmes e séries explicados, onde assistir no streaming e listas para decidir o que ver hoje.",
  locale: "pt_BR",
  language: "pt-BR",
  url: trimSlash(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  author: {
    name: "Gabriel",
  },
  social: {
    twitter: "",
    instagram: "",
  },
  amazon: {
    domain: "www.amazon.com.br",
    tag: process.env.NEXT_PUBLIC_AMAZON_TAG || "",
    disclosure:
      "Como Associado da Amazon, este site recebe por compras qualificadas.",
  },
  ads: {
    enabled: process.env.NEXT_PUBLIC_ADS_ENABLED === "true",
    label: "Publicidade",
    /** Insere um anúncio a cada N parágrafos do post. */
    everyParagraphs: 4,
    /** Máximo de anúncios inseridos automaticamente por post. */
    maxPerPost: 3,
    /** Altura reservada (px) para evitar layout shift (CLS). */
    minHeight: 280,
  },
  categories,
} as const;

export type SiteConfig = typeof siteConfig;

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
