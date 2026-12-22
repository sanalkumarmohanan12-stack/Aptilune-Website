import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The container (Dockerfile) needs a server that runs on its own. Vercel makes its own kind.
  output: process.env.BUILD_STANDALONE ? "standalone" : undefined,
  cacheComponents: true,
  partialPrefetching: true,
  // The site is one page now. The pages it used to have lead to their part of the story.
  redirects() {
    return [
      { source: "/platform", destination: "/#inside", permanent: true },
      { source: "/solutions", destination: "/#inside", permanent: true },
      { source: "/demo", destination: "/#demo", permanent: true },
    ];
  },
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
