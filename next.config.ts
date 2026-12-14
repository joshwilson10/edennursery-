import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Add the domains your photos are hosted on, e.g. a CMS or CDN.
    remotePatterns: [],
  },
};

export default nextConfig;
