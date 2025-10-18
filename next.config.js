/** @type {import('next').NextConfig} */
const nextConfig = {
  // output: 'export', // 개발 모드에서는 주석 처리
  trailingSlash: true,
  images: {
    unoptimized: true,
    domains: ['images.unsplash.com', 'via.placeholder.com'],
  },
}

module.exports = nextConfig
