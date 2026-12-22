import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  // Folder-style URLs (/about/ -> /about/index.html) suit GitHub Pages and match the old site's URLs.
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
