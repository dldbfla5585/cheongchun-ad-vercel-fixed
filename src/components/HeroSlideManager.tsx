'use client'

import { useState, useEffect } from 'react'

interface HeroSlideManagerProps {
  onClose: () => void
  onUpdate: (images: string[]) => void
}

export default function HeroSlideManager({ onClose, onUpdate }: HeroSlideManagerProps) {
  const [heroImages, setHeroImages] = useState<string[]>([])
  const [isUploading, setIsUploading] = useState(false)
  const [uploadedImage, setUploadedImage] = useState<string>('')

  useEffect(() => {
    // 기존 Hero 이미지 로드
    const savedHeroImages = localStorage.getItem('heroImages')
    if (savedHeroImages) {
      setHeroImages(JSON.parse(savedHeroImages))
    }
  }, [])

  // 파일 업로드
  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    // 이미지 파일만 허용
    if (!file.type.startsWith('image/')) {
      alert('이미지 파일만 업로드 가능합니다.')
      return
    }

    // 파일 크기 제한 (10MB)
    if (file.size > 10 * 1024 * 1024) {
      alert('파일 크기는 10MB 이하여야 합니다.')
      return
    }

    setIsUploading(true)
    setUploadedImage('')

    try {
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })

      const result = await response.json()

      if (result.success) {
        setUploadedImage(result.filePath)
        alert('이미지가 성공적으로 업로드되었습니다!')
      } else {
        alert(`업로드 실패: ${result.error}`)
      }
    } catch (error) {
      console.error('업로드 오류:', error)
      alert('업로드 중 오류가 발생했습니다.')
    } finally {
      setIsUploading(false)
    }
  }

  // 이미지 추가
  const handleAddImage = () => {
    if (uploadedImage && !heroImages.includes(uploadedImage)) {
      const newImages = [...heroImages, uploadedImage]
      setHeroImages(newImages)
      setUploadedImage('')
    }
  }

  // 이미지 제거
  const handleRemoveImage = (index: number) => {
    const newImages = heroImages.filter((_, i) => i !== index)
    setHeroImages(newImages)
  }

  // 이미지 순서 변경 (위로)
  const handleMoveUp = (index: number) => {
    if (index > 0) {
      const newImages = [...heroImages]
      const temp = newImages[index]
      newImages[index] = newImages[index - 1]
      newImages[index - 1] = temp
      setHeroImages(newImages)
    }
  }

  // 이미지 순서 변경 (아래로)
  const handleMoveDown = (index: number) => {
    if (index < heroImages.length - 1) {
      const newImages = [...heroImages]
      const temp = newImages[index]
      newImages[index] = newImages[index + 1]
      newImages[index + 1] = temp
      setHeroImages(newImages)
    }
  }

  // 수동 경로 추가
  const handleAddManualPath = () => {
    const path = prompt('이미지 경로를 입력하세요 (예: /images/photo.jpg):')
    if (path && !heroImages.includes(path)) {
      const newImages = [...heroImages, path]
      setHeroImages(newImages)
    }
  }

  // 저장
  const handleSave = () => {
    localStorage.setItem('heroImages', JSON.stringify(heroImages))
    onUpdate(heroImages)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-semibold mb-4">홈페이지 슬라이드 관리</h2>
        
        {/* 새 이미지 업로드 */}
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <h3 className="text-lg font-medium mb-3">새 이미지 추가</h3>
          <div className="space-y-3">
            {/* 파일 업로드 */}
            <div className="flex items-center space-x-4">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
                id="hero-image-upload"
                disabled={isUploading}
              />
              <label
                htmlFor="hero-image-upload"
                className={`flex-1 px-4 py-2 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 transition-colors text-center ${
                  isUploading ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {isUploading ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                    <span>업로드 중...</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center space-x-2">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    <span>📷 사진 선택 또는 촬영</span>
                  </div>
                )}
              </label>
              <button
                onClick={handleAddManualPath}
                className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700"
              >
                경로 입력
              </button>
            </div>
            
            {/* 업로드된 이미지 미리보기 및 추가 버튼 */}
            {uploadedImage && (
              <div className="mt-3">
                <img
                  src={uploadedImage}
                  alt="업로드된 이미지"
                  className="w-full h-32 object-cover rounded-lg border"
                />
                <div className="flex justify-center mt-2">
                  <button
                    onClick={handleAddImage}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    슬라이드에 추가
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 현재 슬라이드 이미지 목록 */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium">현재 슬라이드 이미지 ({heroImages.length}개)</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {heroImages.map((image, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-600">
                    {index + 1}번째 슬라이드
                  </span>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleMoveUp(index)}
                      disabled={index === 0}
                      className="text-blue-600 hover:text-blue-800 disabled:text-gray-400 disabled:cursor-not-allowed text-sm"
                    >
                      ↑
                    </button>
                    <button
                      onClick={() => handleMoveDown(index)}
                      disabled={index === heroImages.length - 1}
                      className="text-blue-600 hover:text-blue-800 disabled:text-gray-400 disabled:cursor-not-allowed text-sm"
                    >
                      ↓
                    </button>
                    <button
                      onClick={() => handleRemoveImage(index)}
                      className="text-red-600 hover:text-red-800 text-sm"
                    >
                      삭제
                    </button>
                  </div>
                </div>
                <img
                  src={image}
                  alt={`슬라이드 ${index + 1}`}
                  className="w-full h-32 object-cover rounded-lg"
                />
                <p className="text-xs text-gray-500 mt-2 truncate">{image}</p>
              </div>
            ))}
          </div>
          
          {heroImages.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <p>슬라이드 이미지가 없습니다.</p>
              <p className="text-sm">위에서 이미지를 추가해주세요.</p>
            </div>
          )}
        </div>

        <div className="flex justify-end space-x-4 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-600 hover:text-gray-800"
          >
            취소
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            저장
          </button>
        </div>
      </div>
    </div>
  )
}


