/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'upload.wikimedia.org' },
      { protocol: 'https', hostname: 'i.pravatar.cc' },
      { protocol: 'https', hostname: 'img.youtube.com' }
    ],
    formats: ['image/avif', 'image/webp']
  },
  experimental: { optimizePackageImports: ['lucide-react', 'framer-motion'] }
};
export default nextConfig;
