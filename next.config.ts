import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Allow external images if needed
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  // Handle pdfjs-dist worker
  webpack: (config) => {
    config.resolve.alias.canvas = false;
    return config;
  },
  turbopack: {},
  // Server external packages
  serverExternalPackages: ['bcryptjs'],
};

export default nextConfig;
