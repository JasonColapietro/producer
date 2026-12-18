import type { NextConfig } from "next";

const config: NextConfig = {
  transpilePackages: ["@producer/core"],
  serverExternalPackages: ["googleapis", "@neondatabase/serverless"],
  // Paths are case-sensitive; one route serves both spellings.
  async rewrites() {
    return [{ source: "/AGENTS.md", destination: "/agents.md" }];
  },
  webpack: (cfg) => {
    // Let the TS core's ".js" ESM import specifiers resolve to ".ts" source.
    cfg.resolve.extensionAlias = {
      ...(cfg.resolve.extensionAlias ?? {}),
      ".js": [".ts", ".tsx", ".js", ".jsx"],
    };
    return cfg;
  },
};

export default config;
