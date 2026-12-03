/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === 'production';

const nextConfig = {
  distDir: isProd ? '.next' : '.next-dev',
  eslint: {
    ignoreDuringBuilds: true,
  },
  pageExtensions: ['page.jsx', 'page.js'],
  experimental: {},
  reactStrictMode: false,
  images: {},
  webpack(config, { isServer }) {
    if (!isServer) {
      config.externals.push('sharp');
    }
    config.module.rules.push({
      test: /\.(glsl|vs|fs|vert|frag)$/,
      exclude: /node_modules/,
      use: ['raw-loader', 'glslify-loader'],
    });

    return config;
  },
  headers: async () => {
    const securityHeaders = [
      {
        key: 'X-Content-Type-Options',
        value: 'nosniff',
      },
      {
        key: 'X-XSS-Protection',
        value: '1; mode=block',
      },
    ];

    // Only set X-Frame-Options in production so VS Code Simple Browser (iframe) works in dev
    if (isProd) {
      securityHeaders.push({
        key: 'X-Frame-Options',
        value: 'SAMEORIGIN',
      });
    }

    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ];
  },
  redirects: async () => [
    {
      source: '/home',
      destination: '/',
      permanent: true,
    },
    {
      source: '/404',
      destination: '/',
      permanent: true,
    },
  ],
};

module.exports = nextConfig;
