import type { NextConfig } from "next";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  output: "standalone",
  turbopack: {
    root,
  },
  // The root layout lives under [lang], so unmatched URLs need their own 404.
  experimental: {
    globalNotFound: true,
  },
  // English is served at the root; /en only exists internally.
  async rewrites() {
    return [{ source: "/", destination: "/en" }];
  },
  async redirects() {
    return [{ source: "/en", destination: "/", permanent: true }];
  },
  // CV PDF se nesmí cachovat — jinak prohlížeč/Cloudflare drží starou verzi
  // po `max-age` i po nasazení nové. no-store → vždy čerstvá verze.
  async headers() {
    return [
      {
        source: "/cv/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store, must-revalidate" },
        ],
      },
    ];
  },
};

export default nextConfig;
