/** @type {import('next').NextConfig} */
const nextConfig = {
  // Required for Dokploy / Docker. See ~/.claude/skills/nextjs-dokploy-deploy
  output: "standalone",

  // Image optimisation works in standalone mode
  images: {
    formats: ["image/avif", "image/webp"],
  },

  // MDX support comes next — install @next/mdx when ready
  // pageExtensions: ['ts', 'tsx', 'mdx'],

  experimental: {
    // Faster builds
    optimizePackageImports: ["lucide-react"],
  },
};

export default nextConfig;
