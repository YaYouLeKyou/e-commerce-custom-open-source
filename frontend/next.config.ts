import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "9000",
        pathname: "/static/**",
      },
      {
        protocol: "https",
        hostname: "localhost",
        port: "9000",
        pathname: "/static/**",
      },
    ],
    // Disable optimization for localhost images during development
    unoptimized: true,
  },
};

export default nextConfig;
