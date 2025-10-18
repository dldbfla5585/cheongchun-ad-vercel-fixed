import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '청춘광고 관리자',
  description: '청춘광고 관리자 페이지',
  robots: 'noindex, nofollow', // 검색엔진에서 제외
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="bg-gray-50 min-h-screen pt-20 sm:pt-24">
      <div className="min-h-screen">
        {children}
      </div>
    </div>
  )
}







