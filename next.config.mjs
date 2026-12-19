/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Next 15.5 bug: a visitor disconnecting mid-resize leaves that image hanging for everyone until restart.
    unoptimized: true,
  },
};

export default nextConfig;
