/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Vercel resizes images on its own servers. Elsewhere Next 15.5 does it, and has a bug: a visitor
    // disconnecting mid-resize leaves that image hanging for everyone until restart.
    unoptimized: !process.env.VERCEL,
    formats: ["image/webp"],
    // Originals are 1400px wide. Few sizes and a long cache keep well inside Vercel's monthly quota.
    deviceSizes: [480, 640, 828, 1080, 1400],
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
};

export default nextConfig;
