import type { NextConfig } from "next";

// Bundle analyzer import.
import withBundleAnalyzer from '@next/bundle-analyzer';
const withBundleAnalyzerConfig = withBundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
  },
};

export default withBundleAnalyzerConfig(nextConfig);
