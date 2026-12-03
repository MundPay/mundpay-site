import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Gera um build enxuto para rodar em container (ver Dockerfile)
  output: "standalone",
  async rewrites() {
    const ordersOrigin = "https://orders.mundpay.com";

    return {
      beforeFiles: [
        {
          source: "/_next/image",
          has: [
            {
              type: "query",
              key: "url",
              value: "(?:/images/.*|https://production-mundpay\\.s3\\.us-east-2\\.amazonaws\\.com/products/.*)",
            },
          ],
          destination: ordersOrigin + "/_next/image",
        },
      ],
      afterFiles: [
        {
          source: "/marketplace/sitemap.xml",
          destination: ordersOrigin + "/sitemap.xml",
        },
        {
          source: "/marketplace/:path*",
          destination: ordersOrigin + "/marketplace/:path*",
        },
        {
          source: "/api/marketplace/:path*",
          destination: ordersOrigin + "/api/marketplace/:path*",
        },
        {
          source: "/images/:path*",
          destination: ordersOrigin + "/images/:path*",
        },
        // Os arquivos estáticos do site têm prioridade pelo filesystem.
        {
          source: "/_next/static/:path+",
          destination: ordersOrigin + "/_next/static/:path+",
        },
      ],
    };
  },
};

export default nextConfig;
