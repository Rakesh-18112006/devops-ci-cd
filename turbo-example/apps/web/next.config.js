/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["@repo/db", "@repo/ui"],
  turbopack: {
    resolveAlias: {
      "./enums.js": "./enums.ts",
      "./internal/class.js": "./internal/class.ts",
      "./internal/prismaNamespace.js": "./internal/prismaNamespace.ts",
    },
    resolveExtensions: [".ts", ".tsx", ".js", ".jsx", ".mjs", ".json"],
  },
};

export default nextConfig;
