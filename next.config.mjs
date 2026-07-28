/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: true },
  // Cloudflare Pages serves this as a static site - no Node.js server runtime.
  output: "export",
};

export default nextConfig;
