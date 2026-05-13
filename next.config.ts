import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/public",
  trailingSlash: true,
};

export default nextConfig;
