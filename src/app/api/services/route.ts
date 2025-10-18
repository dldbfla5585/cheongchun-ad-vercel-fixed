import { NextRequest, NextResponse } from 'next/server'
import { servicesKV } from '@/lib/kv'

// GET: 서비스 데이터 조회
export async function GET() {
  try {
    const services = await servicesKV.getAll()
    return NextResponse.json({ success: true, data: services })
  } catch (error) {
    console.error('서비스 데이터 조회 실패:', error)
    return NextResponse.json({ success: false, error: '데이터 조회 실패' }, { status: 500 })
  }
}

// POST: 서비스 데이터 저장
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { services } = body

    if (!Array.isArray(services)) {
      return NextResponse.json({ 
        success: false, 
        error: '서비스 배열이 필요합니다' 
      }, { status: 400 })
    }

    await servicesKV.saveAll(services)
    return NextResponse.json({ success: true, data: services })
  } catch (error) {
    console.error('서비스 데이터 저장 실패:', error)
    return NextResponse.json({ success: false, error: '데이터 저장 실패' }, { status: 500 })
  }
}
