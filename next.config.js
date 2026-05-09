/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack(config) {
    // Reduce file watcher load in constrained environments (fixes EMFILE).
    return {
      ...config,
      watchOptions: {
        ...(config.watchOptions || {}),
        poll: 1000,
        aggregateTimeout: 300
      }
    };
  }
};

export default nextConfig;

