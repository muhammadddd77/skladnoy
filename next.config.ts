import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  experimental: { serverActions: { bodySizeLimit: "9mb" } },
  allowedDevOrigins: ["192.168.*.*", "172.20.10.*"],
};

export default nextConfig;
