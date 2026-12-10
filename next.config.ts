import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A fully static site in `out/`, served by Cloudflare. Every tool and
  // category page comes from generateStaticParams, so nothing renders at
  // request time. (cacheComponents and partialPrefetching were removed with
  // the move: both are server-rendering features, and cacheComponents
  // rejects the force-static config that output: "export" needs.)
  output: "export",
  images: { unoptimized: true },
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
