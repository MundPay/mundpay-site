import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Gera um build enxuto para rodar em container (ver Dockerfile)
  output: "standalone",
  async redirects() {
    return [
      {
        source: "/marketplace/sitemap.xml",
        destination: "https://orders.mundpay.com/sitemap.xml",
        permanent: false,
      },
      {
        source: "/marketplace/:path*",
        destination: "https://orders.mundpay.com/marketplace/:path*",
        permanent: false,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/api/marketplace/:path*",
        destination: "https://orders.mundpay.com/api/marketplace/:path*",
      },
      {
        source: "/images/:path*",
        destination: "https://orders.mundpay.com/images/:path*",
      },
    ];
  },
};

export default nextConfig;
