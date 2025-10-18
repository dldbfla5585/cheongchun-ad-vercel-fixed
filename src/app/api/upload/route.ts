import { NextRequest, NextResponse } from 'next/server'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'

export async function POST(request: NextRequest) {
  try {
    const data = await request.formData()
    const file: File | null = data.get('file') as unknown as File

    if (!file) {
      return NextResponse.json({ success: false, error: '파일이 없습니다.' })
    }

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    // 파일명 생성 (타임스탬프 + 원본 파일명)
    const timestamp = Date.now()
    const originalName = file.name
    const extension = originalName.split('.').pop()
    const fileName = `upload_${timestamp}.${extension}`

    // public/images/uploaded 폴더 생성
    const uploadDir = join(process.cwd(), 'public', 'images', 'uploaded')
    await mkdir(uploadDir, { recursive: true })

    // 파일 저장
    const filePath = join(uploadDir, fileName)
    await writeFile(filePath, buffer)

    // 웹에서 접근 가능한 경로 반환
    const webPath = `/images/uploaded/${fileName}`

    return NextResponse.json({ 
      success: true, 
      filePath: webPath,
      fileName: fileName
    })
  } catch (error) {
    console.error('파일 업로드 오류:', error)
    return NextResponse.json({ 
      success: false, 
      error: '파일 업로드 중 오류가 발생했습니다.' 
    })
  }
}

