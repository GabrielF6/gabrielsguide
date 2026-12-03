import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AdSlot } from "@/components/AdSlot";
import { AmazonProduct } from "@/components/AmazonProduct";
import { PostCard } from "@/components/PostCard";
import { WhereToWatch } from "@/components/WhereToWatch";
import { siteConfig } from "@/config/site";

describe("AdSlot", () => {
  it("mostra o rótulo Publicidade e reserva altura", () => {
    const { container } = render(<AdSlot id="teste" minHeight={250} />);
    expect(screen.getByText("Publicidade")).toBeInTheDocument();
    expect(screen.getByRole("complementary", { name: "Publicidade" })).toHaveAttribute("data-ad-slot", "teste");
    expect(container.querySelector(".ad-slot__body")).toHaveStyle({ minHeight: "250px" });
  });

  it("usa a altura padrão da config", () => {
    const { container } = render(<AdSlot id="padrao" />);
    expect(container.querySelector(".ad-slot__body")).toHaveStyle({ minHeight: `${siteConfig.ads.minHeight}px` });
  });
});

describe("AmazonProduct", () => {
  it("renderiza link patrocinado para a Amazon", () => {
    render(<AmazonProduct asin="B0ABC12345" title="Blu-ray" price="R$ 49,90" />);
    const link = screen.getByRole("link", { name: "Ver na Amazon" });
    expect(link.getAttribute("href")).toMatch(/^https:\/\/www\.amazon\.com\.br\/dp\/B0ABC12345/);
    expect(link).toHaveAttribute("rel", expect.stringContaining("sponsored"));
    expect(link).toHaveAttribute("target", "_blank");
    expect(screen.getByText(siteConfig.amazon.disclosure)).toBeInTheDocument();
  });
});

describe("PostCard", () => {
  it("mostra título com link, categoria e data", () => {
    render(
      <PostCard
        post={{
          slug: "meu-post",
          title: "Meu post",
          description: "Resumo",
          date: "2026-12-01",
          category: "final-explicado",
          readingMinutes: 4,
        }}
      />,
    );
    expect(screen.getByRole("link", { name: "Meu post" })).toHaveAttribute("href", "/posts/meu-post");
    expect(screen.getByRole("link", { name: "Final explicado" })).toHaveAttribute("href", "/categoria/final-explicado");
    expect(screen.getByText("1 de dezembro de 2026")).toHaveAttribute("datetime", "2026-12-01");
  });
});

describe("WhereToWatch", () => {
  it("lista os serviços", () => {
    render(<WhereToWatch title="Série" options={[{ service: "Streaming X", kind: "assinatura" }]} checkedAt="2026-11-28" />);
    expect(screen.getByRole("heading", { name: "Onde assistir Série" })).toBeInTheDocument();
    expect(screen.getByText("Streaming X")).toBeInTheDocument();
  });
});
