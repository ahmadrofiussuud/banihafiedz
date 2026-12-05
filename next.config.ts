import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: ".next",
  poweredByHeader: false,
  experimental: {
    cpus: 1,
    workerThreads: false,
    webpackBuildWorker: false,
  },
  webpack(config) {
    config.parallelism = 1;
    return config;
  },
};

export default nextConfig;
