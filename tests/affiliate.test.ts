import { describe, expect, it } from "vitest";
import { amazonProductUrl, isValidAsin } from "@/lib/affiliate";

describe("amazonProductUrl", () => {
  it("monta o link com a tag de associado", () => {
    expect(amazonProductUrl("b0abc12345", "meutag-20", "www.amazon.com.br")).toBe(
      "https://www.amazon.com.br/dp/B0ABC12345?tag=meutag-20",
    );
  });

  it("omite a tag quando vazia", () => {
    expect(amazonProductUrl("B0ABC12345", "", "www.amazon.com.br")).toBe("https://www.amazon.com.br/dp/B0ABC12345");
  });

  it("rejeita ASIN inválido", () => {
    expect(isValidAsin("123")).toBe(false);
    expect(() => amazonProductUrl("123", "x")).toThrow(/ASIN inválido/);
  });
});
