/**
 * Plugin remark que insere <AdSlot /> entre parágrafos de nível superior do MDX.
 * Nunca insere depois do último bloco, para o anúncio não ficar colado no fim do post.
 */

type Node = { type: string; children?: Node[]; [key: string]: unknown };

export type AdSlotsOptions = {
  /** Insere um anúncio a cada N parágrafos. */
  every?: number;
  /** Máximo de anúncios inseridos. */
  max?: number;
  /** Nome do componente MDX usado. */
  component?: string;
};

export function createAdNode(component: string, index: number): Node {
  return {
    type: "mdxJsxFlowElement",
    name: component,
    attributes: [
      { type: "mdxJsxAttribute", name: "id", value: `in-article-${index}` },
    ],
    children: [],
  };
}

export function insertAdSlots(tree: Node, options: AdSlotsOptions = {}): number {
  const every = Math.max(1, options.every ?? 4);
  const max = Math.max(0, options.max ?? 3);
  const component = options.component ?? "AdSlot";
  const children = tree.children ?? [];
  const out: Node[] = [];
  let paragraphs = 0;
  let inserted = 0;

  children.forEach((child, i) => {
    out.push(child);
    if (child.type !== "paragraph") return;
    paragraphs++;
    const isLast = i === children.length - 1;
    if (paragraphs % every === 0 && inserted < max && !isLast) {
      inserted++;
      out.push(createAdNode(component, inserted));
    }
  });

  tree.children = out;
  return inserted;
}

export default function remarkAdSlots(options: AdSlotsOptions = {}) {
  return (tree: Node) => {
    insertAdSlots(tree, options);
  };
}
