'use client'

import { useState, useEffect } from 'react'
import AdminLogin from './AdminLogin'
import AdminPasswordChange from './AdminPasswordChange'
import HeroSlideManager from './HeroSlideManager'
import RepresentativePhotoManager from './RepresentativePhotoManager'
import VideoManager from './VideoManager'
import ServiceManager from './ServiceManager'

interface GalleryItem {
  id: number
  category: string
  title: string
  description: string
  image: string
  images: string[]
  tags: string[]
}

export default function AdminGallery() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([])
  const [isEditing, setIsEditing] = useState(false)
  const [editingItem, setEditingItem] = useState<GalleryItem | null>(null)
  const [newItem, setNewItem] = useState<Partial<GalleryItem>>({
    category: 'franchise',
    title: '',
    description: '',
    image: '',
    images: [],
    tags: []
  })
  const [newTag, setNewTag] = useState('')
  const [heroImages, setHeroImages] = useState<string[]>([])
  const [isUploading, setIsUploading] = useState(false)
  const [uploadedImage, setUploadedImage] = useState<string>('')
  const [uploadedImages, setUploadedImages] = useState<string[]>([])
  const [showPasswordChange, setShowPasswordChange] = useState(false)
  const [showHeroManager, setShowHeroManager] = useState(false)
  const [showRepresentativePhotoManager, setShowRepresentativePhotoManager] = useState(false)
  const [showVideoManager, setShowVideoManager] = useState(false)
  const [showServiceManager, setShowServiceManager] = useState(false)

  const categories = [
    { id: 'franchise', name: '프랜차이즈' },
    { id: 'restaurant', name: '음식점' },
    { id: 'bar', name: '주점' },
    { id: 'cafe', name: '카페&빵집' },
    { id: 'hospital', name: '병원&약국' },
    { id: 'education', name: '교육기관' },
    { id: 'beauty', name: '뷰티&헬스' },
    { id: 'construction', name: '건설&부동산' },
    { id: 'corporate', name: '기업&관공서' },
    { id: 'etc', name: '기타' }
  ]

  // 인증 상태 확인
  useEffect(() => {
    const checkAuth = () => {
      const isLoggedIn = sessionStorage.getItem('adminLoggedIn') === 'true'
      setIsAuthenticated(isLoggedIn)
      setIsLoading(false)
    }
    
    checkAuth()
  }, [])

  // 로컬 스토리지에서 갤러리 데이터 로드
  useEffect(() => {
    if (!isAuthenticated) return

    const savedItems = localStorage.getItem('galleryItems')
    if (savedItems) {
      setGalleryItems(JSON.parse(savedItems))
    } else {
      // 기본 데이터 로드
      const defaultItems: GalleryItem[] = [
        {
          id: 1,
          category: 'led',
          title: 'LED 간판 시공 사례 1',
          description: '상업지구 LED 간판 설치',
          image: '/images/photo_2025-09-24_22-53-48.jpg',
          images: ['/images/photo_2025-09-24_22-53-48.jpg'],
          tags: ['LED', '간판', '상업지구']
        },
        {
          id: 2,
          category: 'flex',
          title: '플렉스 간판 제작',
          description: '카페 외부 간판 제작',
          image: '/images/photo_2025-09-24_22-54-11.jpg',
          images: ['/images/photo_2025-09-24_22-54-11.jpg'],
          tags: ['플렉스', '간판', '카페']
        }
      ]
      setGalleryItems(defaultItems)
      localStorage.setItem('galleryItems', JSON.stringify(defaultItems))
    }

    // Hero 이미지 로드
    const savedHeroImages = localStorage.getItem('heroImages')
    if (savedHeroImages) {
      setHeroImages(JSON.parse(savedHeroImages))
    } else {
      // 기본 Hero 이미지
      const defaultHeroImages = [
        '/images/photo_2025-09-24_22-53-48.jpg',
        '/images/photo_2025-09-24_22-54-11.jpg',
        '/images/photo_2025-09-24_22-52-43.jpg',
        '/images/photo_2025-09-24_22-52-05.jpg',
        '/images/photo_2025-09-24_22-50-37.jpg',
        '/images/photo_2025-09-24_22-48-51.jpg',
        '/images/photo_2025-09-24_22-47-27.jpg',
        '/images/photo_2025-09-24_22-37-38.jpg'
      ]
      setHeroImages(defaultHeroImages)
      localStorage.setItem('heroImages', JSON.stringify(defaultHeroImages))
    }
  }, [isAuthenticated])

  // 로그아웃 함수
  const handleLogout = () => {
    sessionStorage.removeItem('adminLoggedIn')
    setIsAuthenticated(false)
  }

  // 로딩 중이면 로딩 표시
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">로딩 중...</p>
        </div>
      </div>
    )
  }

  // 인증되지 않았으면 로그인 페이지 표시
  if (!isAuthenticated) {
    return <AdminLogin onLogin={() => setIsAuthenticated(true)} />
  }

  // 갤러리 데이터 저장
  const saveGalleryItems = (items: GalleryItem[]) => {
    setGalleryItems(items)
    localStorage.setItem('galleryItems', JSON.stringify(items))
  }

  // Hero 이미지 업데이트
  const handleHeroImagesUpdate = (images: string[]) => {
    setHeroImages(images)
    localStorage.setItem('heroImages', JSON.stringify(images))
  }

  // 대표사진 업데이트
  const handleRepresentativePhotoUpdate = (imagePath: string) => {
    localStorage.setItem('representativePhoto', imagePath)
  }

  // 영상 업데이트
  const handleVideosUpdate = (videos: any[]) => {
    localStorage.setItem('videos', JSON.stringify(videos))
  }

  // 서비스 업데이트
  const handleServicesUpdate = (services: any[]) => {
    localStorage.setItem('services', JSON.stringify(services))
  }

  // 새 아이템 추가
  const handleAddItem = () => {
    if (!newItem.title || !newItem.description || !newItem.image) {
      alert('모든 필드를 입력해주세요.')
      return
    }

    const item: GalleryItem = {
      id: Date.now(),
      category: newItem.category || 'franchise',
      title: newItem.title,
      description: newItem.description,
      image: newItem.image,
      images: newItem.images || [newItem.image],
      tags: newItem.tags || []
    }

    const updatedItems = [...galleryItems, item]
    saveGalleryItems(updatedItems)
    setNewItem({
      category: 'franchise',
      title: '',
      description: '',
      image: '',
      images: [],
      tags: []
    })
    setUploadedImages([])
  }

  // 아이템 수정
  const handleEditItem = (item: GalleryItem) => {
    setEditingItem(item)
    setIsEditing(true)
  }

  // 아이템 수정 저장
  const handleSaveEdit = () => {
    if (!editingItem) return

    const updatedItems = galleryItems.map(item =>
      item.id === editingItem.id ? editingItem : item
    )
    saveGalleryItems(updatedItems)
    setIsEditing(false)
    setEditingItem(null)
  }

  // 아이템 삭제
  const handleDeleteItem = (id: number) => {
    if (confirm('정말 삭제하시겠습니까?')) {
      const updatedItems = galleryItems.filter(item => item.id !== id)
      saveGalleryItems(updatedItems)
    }
  }

  // 태그 추가
  const handleAddTag = () => {
    if (newTag.trim() && editingItem) {
      setEditingItem({
        ...editingItem,
        tags: [...editingItem.tags, newTag.trim()]
      })
      setNewTag('')
    }
  }

  // 태그 삭제
  const handleRemoveTag = (tagToRemove: string) => {
    if (editingItem) {
      setEditingItem({
        ...editingItem,
        tags: editingItem.tags.filter(tag => tag !== tagToRemove)
      })
    }
  }

  // 단일 파일 업로드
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
        setNewItem({ ...newItem, image: result.filePath })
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

  // 여러 파일 업로드
  const handleMultipleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (!files || files.length === 0) return

    // 최대 10개 파일 제한
    if (files.length > 10) {
      alert('최대 10개까지 업로드 가능합니다.')
      return
    }

    setIsUploading(true)
    const newUploadedImages: string[] = []

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i]

        // 이미지 파일만 허용
        if (!file.type.startsWith('image/')) {
          alert(`${file.name}은(는) 이미지 파일이 아닙니다.`)
          continue
        }

        // 파일 크기 제한 (10MB)
        if (file.size > 10 * 1024 * 1024) {
          alert(`${file.name}의 크기는 10MB 이하여야 합니다.`)
          continue
        }

        const formData = new FormData()
        formData.append('file', file)

        const response = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        })

        const result = await response.json()

        if (result.success) {
          newUploadedImages.push(result.filePath)
        } else {
          alert(`${file.name} 업로드 실패: ${result.error}`)
        }
      }

      if (newUploadedImages.length > 0) {
        setUploadedImages(newUploadedImages)
        setNewItem({ ...newItem, images: newUploadedImages, image: newUploadedImages[0] })
        alert(`${newUploadedImages.length}개 이미지가 성공적으로 업로드되었습니다!`)
      }
    } catch (error) {
      console.error('업로드 오류:', error)
      alert('업로드 중 오류가 발생했습니다.')
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center space-x-4">
              <h1 className="text-3xl font-bold text-gray-900">관리자 페이지</h1>
              <a
                href="http://localhost:3000"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors text-sm"
              >
                메인 사이트 보기
              </a>
            </div>
            <div className="flex items-center space-x-2 flex-wrap">
              <button
                onClick={() => setShowHeroManager(true)}
                className="bg-green-600 text-white px-3 py-2 rounded-md hover:bg-green-700 transition-colors text-sm"
              >
                슬라이드 관리
              </button>
              <button
                onClick={() => setShowRepresentativePhotoManager(true)}
                className="bg-purple-600 text-white px-3 py-2 rounded-md hover:bg-purple-700 transition-colors text-sm"
              >
                대표사진 관리
              </button>
              <button
                onClick={() => setShowVideoManager(true)}
                className="bg-indigo-600 text-white px-3 py-2 rounded-md hover:bg-indigo-700 transition-colors text-sm"
              >
                영상 관리
              </button>
              <button
                onClick={() => setShowServiceManager(true)}
                className="bg-teal-600 text-white px-3 py-2 rounded-md hover:bg-teal-700 transition-colors text-sm"
              >
                주요업무 관리
              </button>
              <button
                onClick={() => setShowPasswordChange(true)}
                className="bg-yellow-600 text-white px-3 py-2 rounded-md hover:bg-yellow-700 transition-colors text-sm"
              >
                비밀번호 변경
              </button>
              <button
                onClick={handleLogout}
                className="bg-red-600 text-white px-3 py-2 rounded-md hover:bg-red-700 transition-colors text-sm"
              >
                로그아웃
              </button>
            </div>
          </div>

          {/* 새 아이템 추가 폼 */}
          <div className="bg-gray-50 rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold mb-4">새 작업 사례 추가</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  카테고리
                </label>
                <select
                  value={newItem.category}
                  onChange={(e) => setNewItem({...newItem, category: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  제목
                </label>
                <input
                  type="text"
                  value={newItem.title}
                  onChange={(e) => setNewItem({...newItem, title: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="작업 사례 제목"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  설명
                </label>
                <input
                  type="text"
                  value={newItem.description}
                  onChange={(e) => setNewItem({...newItem, description: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="작업 사례 설명"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  이미지 업로드 (여러 개 선택 가능)
                </label>
                <div className="space-y-3">
                  {/* 파일 업로드 버튼 */}
                  <div className="flex items-center space-x-4">
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleMultipleFileUpload}
                      className="hidden"
                      id="multiple-image-upload"
                      disabled={isUploading}
                    />
                    <label
                      htmlFor="multiple-image-upload"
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
                          <span>📷 여러 사진 선택 (최대 10개)</span>
                        </div>
                      )}
                    </label>
                  </div>
                  
                  {/* 업로드된 이미지들 미리보기 */}
                  {uploadedImages.length > 0 && (
                    <div className="mt-3">
                      <p className="text-sm text-gray-600 mb-2">
                        업로드된 이미지 ({uploadedImages.length}개) - 첫 번째 이미지가 대표사진이 됩니다
                      </p>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                        {uploadedImages.map((image, index) => (
                          <div key={index} className="relative">
                            <img
                              src={image}
                              alt={`업로드된 이미지 ${index + 1}`}
                              className="w-full h-24 object-cover rounded-lg"
                            />
                            {index === 0 && (
                              <div className="absolute top-1 left-1 bg-blue-600 text-white text-xs px-2 py-1 rounded">
                                대표
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {/* 수동 경로 입력 (기존 방식) */}
                  <div className="border-t pt-3">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      또는 직접 경로 입력
                    </label>
                    <input
                      type="text"
                      value={newItem.image}
                      onChange={(e) => setNewItem({...newItem, image: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="/images/photo_2025-09-24_22-53-48.jpg"
                    />
                  </div>
                </div>
              </div>
            </div>
            <button
              onClick={handleAddItem}
              className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
            >
              추가하기
            </button>
          </div>

          {/* 갤러리 아이템 목록 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryItems.map((item) => (
              <div key={item.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                      {categories.find(cat => cat.id === item.category)?.name}
                    </span>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEditItem(item)}
                        className="text-blue-600 hover:text-blue-800 text-sm"
                      >
                        수정
                      </button>
                      <button
                        onClick={() => handleDeleteItem(item.id)}
                        className="text-red-600 hover:text-red-800 text-sm"
                      >
                        삭제
                      </button>
                    </div>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                  <p className="text-gray-600 text-sm mb-2">{item.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {item.tags.map((tag, index) => (
                      <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* 수정 모달 */}
          {isEditing && editingItem && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg p-6 w-full max-w-2xl mx-4">
                <h2 className="text-xl font-semibold mb-4">작업 사례 수정</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      카테고리
                    </label>
                    <select
                      value={editingItem.category}
                      onChange={(e) => setEditingItem({...editingItem, category: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {categories.map(cat => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      제목
                    </label>
                    <input
                      type="text"
                      value={editingItem.title}
                      onChange={(e) => setEditingItem({...editingItem, title: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      설명
                    </label>
                    <input
                      type="text"
                      value={editingItem.description}
                      onChange={(e) => setEditingItem({...editingItem, description: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      이미지 경로
                    </label>
                    <input
                      type="text"
                      value={editingItem.image}
                      onChange={(e) => setEditingItem({...editingItem, image: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      태그
                    </label>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {editingItem.tags.map((tag, index) => (
                        <span key={index} className="flex items-center px-2 py-1 bg-blue-100 text-blue-800 text-sm rounded">
                          #{tag}
                          <button
                            onClick={() => handleRemoveTag(tag)}
                            className="ml-1 text-blue-600 hover:text-blue-800"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                    <div className="flex">
                      <input
                        type="text"
                        value={newTag}
                        onChange={(e) => setNewTag(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleAddTag()}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="새 태그 입력"
                      />
                      <button
                        onClick={handleAddTag}
                        className="px-4 py-2 bg-blue-600 text-white rounded-r-md hover:bg-blue-700"
                      >
                        추가
                      </button>
                    </div>
                  </div>
                </div>
                <div className="flex justify-end space-x-4 mt-6">
                  <button
                    onClick={() => setIsEditing(false)}
                    className="px-4 py-2 text-gray-600 hover:text-gray-800"
                  >
                    취소
                  </button>
                  <button
                    onClick={handleSaveEdit}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    저장
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 비밀번호 변경 모달 */}
          {showPasswordChange && (
            <AdminPasswordChange onClose={() => setShowPasswordChange(false)} />
          )}

          {/* 슬라이드 관리 모달 */}
          {showHeroManager && (
            <HeroSlideManager 
              onClose={() => setShowHeroManager(false)}
              onUpdate={handleHeroImagesUpdate}
            />
          )}

          {/* 대표사진 관리 모달 */}
          {showRepresentativePhotoManager && (
            <RepresentativePhotoManager 
              onClose={() => setShowRepresentativePhotoManager(false)}
              onUpdate={handleRepresentativePhotoUpdate}
            />
          )}

          {/* 영상 관리 모달 */}
          {showVideoManager && (
            <VideoManager 
              onClose={() => setShowVideoManager(false)}
              onUpdate={handleVideosUpdate}
            />
          )}

          {/* 서비스 관리 모달 */}
          {showServiceManager && (
            <ServiceManager 
              onClose={() => setShowServiceManager(false)}
              onUpdate={handleServicesUpdate}
            />
          )}
        </div>
      </div>
    </div>
  )
}
