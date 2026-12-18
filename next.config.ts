import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async rewrites() {
    if (process.env.VERCEL === "1") {
      return [
        {
          source: "/assets/mandatory-documents/:path*",
          destination: "https://seacet.edu.in/mandatory-documents/:path*",
        },
      ];
    }
    return [];
  },
  async redirects() {
    return [
      {
        source: "/index.html",
        destination: "/",
        permanent: true,
      },
      {
        source: "/:slug*.html",
        destination: "/:slug*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
