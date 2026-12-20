import type { NextConfig } from "next";

/*
  Two ways to ship the same code:
  - Vercel (default): a normal Next.js server with API routes.
  - GitHub Pages (STATIC_EXPORT=true): plain HTML files, no server. The pages
    are generated at build time, so there is no /api folder in that build.
    GitHub Pages serves the site under /<repository>, hence the basePath.
*/
const isStaticExport = process.env.STATIC_EXPORT === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = isStaticExport
  ? {
      output: "export",
      basePath,
      trailingSlash: true,
      images: { unoptimized: true },
    }
  : {};

export default nextConfig;
