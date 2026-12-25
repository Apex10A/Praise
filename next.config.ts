import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A stray lockfile higher up the disk would otherwise be taken as the root.
  turbopack: {
    root: import.meta.dirname,
  },
};

export default nextConfig;
