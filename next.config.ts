import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
];

const LEGACY_SERVICE_SLUGS = [
  "bridal-mehndi-design-varanasi",
  "wedding-mehndi-varanasi",
  "engagement-mehndi-varanasi",
  "festival-mehndi-varanasi",
  "arabic-mehndi-design-varanasi",
  "rajasthani-mehndi-design-varanasi",
  "gujarati-mehndi-design-varanasi",
  "marwadi-mehndi-design-varanasi",
  "sparkle-mehndi-design-varanasi",
  "karwa-chauth-mehndi-varanasi",
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90, 95],
    deviceSizes: [375, 640, 768, 1024, 1280, 1536, 1920, 2560],
    imageSizes: [64, 128, 256, 384],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  async redirects() {
    return LEGACY_SERVICE_SLUGS.map((slug) => ({
      source: `/${slug}`,
      destination: `/services/${slug}`,
      permanent: true,
    }));
  },
};

export default nextConfig;
