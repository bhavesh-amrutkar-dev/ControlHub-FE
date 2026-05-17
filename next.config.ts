import type { NextConfig } from "next";

/** @type {NextConfig} */
const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },

  compress: true,
  productionBrowserSourceMaps: false,
  reactStrictMode: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
        ],
      },
    ];
  },

  experimental: {
    scrollRestoration: true,
  },


  
};

export default (nextConfig);