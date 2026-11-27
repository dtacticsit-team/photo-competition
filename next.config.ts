import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Competition form can upload up to 4 images (banner + 3 proofs) at 10 MB each; leave headroom.
    serverActions: { bodySizeLimit: "50mb" },
  },
};

export default nextConfig;
