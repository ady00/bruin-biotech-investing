import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  // Let browsers keep the member logos for a week instead of re-checking each one on every visit
  async headers() {
    return [
      {
        source: "/logos/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800" }],
      },
    ];
  },
};

export default nextConfig;
