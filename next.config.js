/** @type {import('next').NextConfig} */
const nextConfig = {
  // Vercel에서는 output: 'export' 사용하지 않음
  trailingSlash: true,
  images: {
    unoptimized: false, // Vercel에서는 이미지 최적화 사용 가능
    domains: ['images.unsplash.com', 'via.placeholder.com'],
  },
  // Vercel 최적화 설정
  experimental: {
    optimizeCss: true,
  },
}

module.exports = nextConfig
