/** @type {import('next').NextConfig} */
const nextConfig = {
  // Force Next.js to use Webpack instead of Turbopack
  experimental: {
    turbo: false, // This disables Turbopack in some versions
  },
  // Or simply ensure you aren't forcing turbopack anywhere
};

export default nextConfig;