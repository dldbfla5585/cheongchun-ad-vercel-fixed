import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const hostname = request.headers.get('host') || ''
  const pathname = request.nextUrl.pathname
  
  // 관리자 서브도메인 체크
  if (hostname.startsWith('admin.')) {
    // admin.cheongchun-ad.com 또는 admin.localhost:3000
    return NextResponse.rewrite(new URL('/admin', request.url))
  }
  
  // /admin 경로로 직접 접근하는 경우 (카페24 호스팅용)
  if (pathname.startsWith('/admin')) {
    return NextResponse.rewrite(new URL('/admin', request.url))
  }
  
  // 메인 도메인은 그대로 진행
  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}





