import { NextRequest, NextResponse } from 'next/server'
import { representativeKV } from '@/lib/kv'

// GET: 대표사진 조회
export async function GET() {
  try {
    const image = await representativeKV.getImage()
    return NextResponse.json({ success: true, data: { image } })
  } catch (error) {
    console.error('대표사진 조회 실패:', error)
    return NextResponse.json({ success: false, error: '이미지 조회 실패' }, { status: 500 })
  }
}

// POST: 대표사진 저장
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { image } = body

    if (!image) {
      return NextResponse.json({ 
        success: false, 
        error: '이미지 경로가 필요합니다' 
      }, { status: 400 })
    }

    await representativeKV.saveImage(image)
    return NextResponse.json({ success: true, data: { image } })
  } catch (error) {
    console.error('대표사진 저장 실패:', error)
    return NextResponse.json({ success: false, error: '이미지 저장 실패' }, { status: 500 })
  }
}
