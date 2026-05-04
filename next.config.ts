import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["got-scraping", "@consumet/extensions"],
};

export default nextConfig;
