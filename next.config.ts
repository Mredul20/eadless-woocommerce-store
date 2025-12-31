import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "ecom-test.local",
      },
      {
        protocol: "https",
        hostname: "ecom-test.local",
      },
      {
        protocol: "http",
        hostname: "localhost",
      },
    ],
    // Disable optimization for local development to bypass loopback restrictions
    unoptimized: true,
  },
};

export default nextConfig;
