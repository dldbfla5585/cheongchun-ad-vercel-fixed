'use client'

import { useState, useEffect } from 'react'

interface RepresentativePhotoManagerProps {
  onClose: () => void
  onUpdate: (imagePath: string) => void
}

export default function RepresentativePhotoManager({ onClose, onUpdate }: RepresentativePhotoManagerProps) {
  const [currentPhoto, setCurrentPhoto] = useState<string>('')
  const [isUploading, setIsUploading] = useState(false)
  const [uploadedImage, setUploadedImage] = useState<string>('')

  useEffect(() => {
    // 현재 대표사진 로드
    const savedPhoto = localStorage.getItem('representativePhoto') || '/images/hi.png'
    setCurrentPhoto(savedPhoto)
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

  // 이미지 적용
  const handleApplyImage = () => {
    if (uploadedImage) {
      setCurrentPhoto(uploadedImage)
      setUploadedImage('')
    }
  }

  // 수동 경로 추가
  const handleAddManualPath = () => {
    const path = prompt('이미지 경로를 입력하세요 (예: /images/photo.jpg):')
    if (path) {
      setCurrentPhoto(path)
    }
  }

  // 저장
  const handleSave = () => {
    localStorage.setItem('representativePhoto', currentPhoto)
    onUpdate(currentPhoto)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-2xl mx-4">
        <h2 className="text-xl font-semibold mb-4">대표사진 관리</h2>
        
        {/* 현재 대표사진 */}
        <div className="mb-6">
          <h3 className="text-lg font-medium mb-3">현재 대표사진</h3>
          <div className="relative">
            <img
              src={currentPhoto}
              alt="현재 대표사진"
              className="w-full h-64 object-contain bg-gray-100 rounded-lg border"
              onError={(e) => {
                e.currentTarget.src = '/images/cheongchun-logo.png'
              }}
            />
            <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg">
              <p className="text-sm font-semibold text-gray-900">대표: 이현규</p>
              <p className="text-xs text-gray-600">청춘광고 대표</p>
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-2 truncate">{currentPhoto}</p>
        </div>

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
                id="representative-photo-upload"
                disabled={isUploading}
              />
              <label
                htmlFor="representative-photo-upload"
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
            
            {/* 업로드된 이미지 미리보기 */}
            {uploadedImage && (
              <div className="mt-3">
                <img
                  src={uploadedImage}
                  alt="업로드된 이미지"
                  className="w-full h-32 object-cover rounded-lg border"
                />
                <div className="flex justify-center mt-2">
                  <button
                    onClick={handleApplyImage}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    대표사진으로 적용
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex justify-end space-x-4">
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

