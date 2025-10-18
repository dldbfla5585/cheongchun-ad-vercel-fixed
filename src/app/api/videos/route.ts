import { NextRequest, NextResponse } from 'next/server'
import { videosKV } from '@/lib/kv'

// GET: 영상 데이터 조회
export async function GET() {
  try {
    const videos = await videosKV.getAll()
    return NextResponse.json({ success: true, data: videos })
  } catch (error) {
    console.error('영상 데이터 조회 실패:', error)
    return NextResponse.json({ success: false, error: '데이터 조회 실패' }, { status: 500 })
  }
}

// POST: 영상 데이터 저장
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { videos } = body

    if (!Array.isArray(videos)) {
      return NextResponse.json({ 
        success: false, 
        error: '영상 배열이 필요합니다' 
      }, { status: 400 })
    }

    await videosKV.saveAll(videos)
    return NextResponse.json({ success: true, data: videos })
  } catch (error) {
    console.error('영상 데이터 저장 실패:', error)
    return NextResponse.json({ success: false, error: '데이터 저장 실패' }, { status: 500 })
  }
}
