import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/listing", destination: "/directory", permanent: true }];
  },
};

export default nextConfig;
