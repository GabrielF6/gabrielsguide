import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "m.media-amazon.com" }],
  },
  // Os posts são lidos do disco; garante que entrem no bundle do servidor (Firebase App Hosting).
  outputFileTracingIncludes: {
    "/*": ["./content/posts/**/*"],
  },
};

export default nextConfig;
