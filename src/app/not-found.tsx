import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Página não encontrada" };

export default function NotFound() {
  return (
    <section className="hero">
      <h1>Página não encontrada</h1>
      <p>
        O conteúdo que você procura não existe ou mudou de endereço. <Link href="/">Voltar ao início</Link>.
      </p>
    </section>
  );
}
