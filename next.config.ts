import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/my-app-todo",
  images: { unoptimized: true },
};

export default nextConfig;
