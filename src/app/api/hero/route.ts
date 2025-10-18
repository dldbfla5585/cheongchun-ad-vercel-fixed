import { NextRequest, NextResponse } from 'next/server'
import { heroDB } from '@/lib/database'

// GET: 히어로 이미지 조회
export async function GET() {
  try {
    const images = heroDB.getImages()
    return NextResponse.json({ success: true, data: images })
  } catch (error) {
    console.error('히어로 이미지 조회 실패:', error)
    return NextResponse.json({ success: false, error: '이미지 조회 실패' }, { status: 500 })
  }
}

// POST: 히어로 이미지 저장
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { images } = body

    if (!Array.isArray(images)) {
      return NextResponse.json({ 
        success: false, 
        error: '이미지 배열이 필요합니다' 
      }, { status: 400 })
    }

    heroDB.saveImages(images)
    return NextResponse.json({ success: true, data: images })
  } catch (error) {
    console.error('히어로 이미지 저장 실패:', error)
    return NextResponse.json({ success: false, error: '이미지 저장 실패' }, { status: 500 })
  }
}
