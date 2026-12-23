/** @type {import('next').NextConfig} */
const nextConfig = {
  // Отключаем индикатор разработки
  devIndicators: {
    buildActivity: false,
  },

  reactStrictMode: true,
  swcMinify: true,
};

module.exports = nextConfig;