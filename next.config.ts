import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/\\[lang\\]/projects/\\[slug\\]": ["./public/images/projects/marketpilot-ai/*.png"],
  },
};

export default nextConfig;
