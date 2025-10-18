import { NextRequest, NextResponse } from 'next/server'
import { galleryKV } from '@/lib/kv'

// GET: 갤러리 데이터 조회
export async function GET() {
  try {
    const items = await galleryKV.getAll()
    return NextResponse.json({ success: true, data: items })
  } catch (error) {
    console.error('갤러리 데이터 조회 실패:', error)
    return NextResponse.json({ success: false, error: '데이터 조회 실패' }, { status: 500 })
  }
}

// POST: 새 갤러리 아이템 추가
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { category, title, description, image, images, tags } = body

    if (!title || !description || !image) {
      return NextResponse.json({ 
        success: false, 
        error: '제목, 설명, 이미지는 필수입니다' 
      }, { status: 400 })
    }

    const newItem = await galleryKV.addItem({
      category: category || 'franchise',
      title,
      description,
      image,
      images: images || [image],
      tags: tags || []
    })

    return NextResponse.json({ success: true, data: newItem })
  } catch (error) {
    console.error('갤러리 아이템 추가 실패:', error)
    return NextResponse.json({ success: false, error: '아이템 추가 실패' }, { status: 500 })
  }
}

// PUT: 갤러리 아이템 수정
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, ...updates } = body

    if (!id) {
      return NextResponse.json({ 
        success: false, 
        error: 'ID는 필수입니다' 
      }, { status: 400 })
    }

    const updatedItem = await galleryKV.updateItem(id, updates)
    
    if (!updatedItem) {
      return NextResponse.json({ 
        success: false, 
        error: '아이템을 찾을 수 없습니다' 
      }, { status: 404 })
    }

    return NextResponse.json({ success: true, data: updatedItem })
  } catch (error) {
    console.error('갤러리 아이템 수정 실패:', error)
    return NextResponse.json({ success: false, error: '아이템 수정 실패' }, { status: 500 })
  }
}

// DELETE: 갤러리 아이템 삭제
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = parseInt(searchParams.get('id') || '0')

    if (!id) {
      return NextResponse.json({ 
        success: false, 
        error: 'ID는 필수입니다' 
      }, { status: 400 })
    }

    const success = await galleryKV.deleteItem(id)
    
    if (!success) {
      return NextResponse.json({ 
        success: false, 
        error: '아이템을 찾을 수 없습니다' 
      }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('갤러리 아이템 삭제 실패:', error)
    return NextResponse.json({ success: false, error: '아이템 삭제 실패' }, { status: 500 })
  }
}
