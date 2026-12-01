/** @type {import('next').NextConfig} */
const nextConfig = {
    basePath: "/Portfolio", // Matches your GitHub Pages repo name
    assetPrefix: "/Portfolio",
    trailingSlash: true, // Ensures URLs end with a slash
    output: 'export', // Enables static HTML export
    // GitHub Pages only serves static files, so Next's on-demand image
    // resizing server isn't available. Serve images as they are.
    images: { unoptimized: true },
  };

  module.exports = nextConfig;
