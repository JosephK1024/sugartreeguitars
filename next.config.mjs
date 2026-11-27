/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // Cap generated widths — sources are max 1600px, so 4K variants are waste
    deviceSizes: [640, 750, 828, 1080, 1200, 1600, 1920],
    minimumCacheTTL: 2678400, // cache optimized images for 31 days
  },
};

export default nextConfig;
