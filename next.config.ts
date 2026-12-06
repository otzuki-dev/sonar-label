import type { NextConfig } from "next";

const isPages = process.env.GITHUB_PAGES === "1";
const basePath = isPages ? "/sonar-label" : "";

const nextConfig: NextConfig = {
  basePath,
  output: isPages ? "export" : undefined,
  trailingSlash: isPages ? true : undefined,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
