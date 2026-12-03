import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { AdSlot } from "@/components/AdSlot";
import { AmazonProduct } from "@/components/AmazonProduct";
import { Spoiler } from "@/components/Spoiler";
import { WhereToWatch } from "@/components/WhereToWatch";

function A({ href = "", ...props }: ComponentPropsWithoutRef<"a">) {
  if (href.startsWith("/")) return <Link href={href} {...props} />;
  return <a href={href} target="_blank" rel="noopener noreferrer" {...props} />;
}

/** Componentes disponíveis dentro dos arquivos .mdx. */
export const mdxComponents = {
  a: A,
  AdSlot,
  AmazonProduct,
  Spoiler,
  WhereToWatch,
};
