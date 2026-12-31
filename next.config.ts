import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Listed in the old sitemap, but the page itself was switched off.
      { source: "/testimonials", destination: "/#reviews", permanent: false },
    ];
  },
};

export default nextConfig;
