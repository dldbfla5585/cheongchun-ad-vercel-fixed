import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: '청춘광고 - 바쁘니까 청춘이다 | LED간판, 플렉스간판, 현수막 전문',
  description: '청춘광고는 LED간판, 플렉스 간판, 현수막, 실사출력 등 다양한 광고 제작 및 시공을 전문으로 하며, 자체 스카이 장비를 보유한 신뢰할 수 있는 파트너입니다.',
  keywords: '청춘광고, 간판, 현수막, LED간판, 플렉스간판, 실사출력, 스카이장비, 광고제작, 시공',
  authors: [{ name: '청춘광고' }],
  icons: {
    icon: '/images/cheongchun-logo.png',
    shortcut: '/images/cheongchun-logo.png',
    apple: '/images/cheongchun-logo.png',
  },
  openGraph: {
    title: '청춘광고 - 바쁘니까 청춘이다',
    description: 'LED간판, 플렉스 간판, 현수막, 실사출력 등 다양한 광고 제작 및 시공 전문',
    type: 'website',
    locale: 'ko_KR',
    images: [
      {
        url: '/images/cheongchun-logo.png',
        width: 1200,
        height: 630,
        alt: '청춘광고 로고',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body className={inter.className}>
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
