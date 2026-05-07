import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow YouTube embeds
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.ytimg.com",
      },
    ],
  },
};

export default nextConfig;
