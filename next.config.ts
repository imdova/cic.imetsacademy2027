import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The old WordPress site served the diploma at this Arabic slug on the same subdomain.
  async redirects() {
    return [
      { source: "/%d8%af%d8%a8%d9%84%d9%88%d9%85%d8%a9-%d9%85%d9%83%d8%a7%d9%81%d8%ad%d8%a9-%d8%a7%d9%84%d8%b9%d8%af%d9%88%d9%8a", destination: "/diploma-infection-control", permanent: true },
      { source: "/دبلومة-مكافحة-العدوي", destination: "/diploma-infection-control", permanent: true },
    ];
  },
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
