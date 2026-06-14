import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  experimental: {
    // Avoid stale server-component payloads during local edits
    serverComponentsHmrCache: false,
  },
  ...(isDev && {
    headers: async () => [
      {
        source: "/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store, no-cache, must-revalidate" },
        ],
      },
    ],
  }),
};

export default nextConfig;
