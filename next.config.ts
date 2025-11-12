/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    reactRefresh: false
  },
  outputFileTracingRoot: __dirname
};

module.exports = nextConfig;
