import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Site 100% estático, servido pelo Firebase Hosting (plano Spark). O build gera a pasta out/.
  output: "export",
  images: {
    // Sem servidor não há otimização de imagem; use imagens já no tamanho certo.
    unoptimized: true,
  },
};

export default nextConfig;
