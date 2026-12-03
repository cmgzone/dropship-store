/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    // Product photography is served locally from /public. If you later point
    // at Alibaba/Alibaba CDN images directly, add the host here.
    remotePatterns: [],
  },
};

export default nextConfig;
