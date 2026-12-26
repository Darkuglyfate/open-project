import path from "node:path";

// The stand always uses the redesign. Its delivery and analytics flags are independent.
const redesign = process.env.NEXT_PUBLIC_ARTALYANS_STAGING === "1" || process.env.ARTALYANS_REDESIGN === "1";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  env: { ARTALYANS_DESIGN: redesign ? "new" : "legacy" },
  images: {
    unoptimized: true,
  },
  turbopack: {
    // Keep global legacy styles and the slider bundle out of the stand.
    resolveAlias: redesign
      ? { "@/app/App": "./src/app/redesign/Landing.tsx" }
      : {},
    root: path.resolve(process.cwd()),
  },
};

export default nextConfig;
