import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
  // Forzar que @aws-sdk se trate como módulo externo del servidor
  serverExternalPackages: ['@aws-sdk/client-polly', '@aws-sdk/client-ses'],
};

export default nextConfig;
