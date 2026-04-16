import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ❌ output: "export",   // is line ko hata diya / comment kar diya

  images: {
    unoptimized: true,
  },
  typescript: {
    // ignoreBuildErrors: true,
  },
};

export default nextConfig;
