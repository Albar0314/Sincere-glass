/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: process.env.NEXT_PUBLIC_WP_HOSTNAME || "cms.sincereglass.com",
      },
    ],
  },
  // SG-GSC-TECH-CANNIB-202612-V1: keep bare test-report PDFs downloadable while preventing SERP index cannibalization
  async headers() {
    return [
      {
        source: "/downloads/test-reports/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, follow" },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
