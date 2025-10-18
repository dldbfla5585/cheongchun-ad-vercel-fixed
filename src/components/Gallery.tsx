'use client'

import { useState, useEffect } from 'react'

interface GalleryItem {
  id: number
  category: string
  title: string
  description: string
  image: string
  images: string[]
  tags: string[]
}

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([])
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  // 로컬 스토리지에서 갤러리 데이터 로드
      useEffect(() => {
        const savedItems = localStorage.getItem('galleryItems')
        if (savedItems) {
          const items = JSON.parse(savedItems)
          // 기존 데이터에 images 배열이 없으면 추가
          const updatedItems = items.map((item: any) => ({
            ...item,
            images: item.images || [item.image]
          }))
          setGalleryItems(updatedItems)
        } else {
      // 기본 데이터 (관리자 페이지에서 관리되지 않는 경우)
      const defaultItems: GalleryItem[] = [
        {
          id: 1,
          category: 'franchise',
          title: '프랜차이즈 매장 간판',
          description: '대형 프랜차이즈 매장 LED 간판 설치',
          image: '/images/photo_2025-09-24_22-53-48.jpg',
          images: ['/images/photo_2025-09-24_22-53-48.jpg', '/images/photo_2025-09-24_22-54-11.jpg'],
          tags: ['프랜차이즈', 'LED', '간판']
        },
        {
          id: 2,
          category: 'restaurant',
          title: '음식점 간판 제작',
          description: '카페 외부 간판 제작',
          image: '/images/photo_2025-09-24_22-54-11.jpg',
          images: ['/images/photo_2025-09-24_22-54-11.jpg', '/images/photo_2025-09-24_22-52-43.jpg'],
          tags: ['음식점', '간판', '카페']
        },
        {
          id: 3,
          category: 'bar',
          title: '주점 이벤트 현수막',
          description: '대형 이벤트 현수막 제작',
          image: '/images/photo_2025-09-24_22-52-43.jpg',
          images: ['/images/photo_2025-09-24_22-52-43.jpg', '/images/photo_2025-09-24_22-52-05.jpg'],
          tags: ['주점', '현수막', '이벤트']
        },
        {
          id: 4,
          category: 'cafe',
          title: '카페 실사출력 작업',
          description: '고해상도 실사출력',
          image: '/images/photo_2025-09-24_22-52-05.jpg',
          images: ['/images/photo_2025-09-24_22-52-05.jpg', '/images/photo_2025-09-24_22-50-37.jpg'],
          tags: ['카페', '실사출력', '고해상도']
        },
        {
          id: 5,
          category: 'hospital',
          title: '병원 간판 시공',
          description: '병원 건물 LED 간판',
          image: '/images/photo_2025-09-24_22-50-37.jpg',
          images: ['/images/photo_2025-09-24_22-50-37.jpg', '/images/photo_2025-09-24_22-48-51.jpg'],
          tags: ['병원', 'LED', '건물']
        },
        {
          id: 6,
          category: 'education',
          title: '교육기관 간판 시공',
          description: '매장 내부 간판 설치',
          image: '/images/photo_2025-09-24_22-48-51.jpg',
          images: ['/images/photo_2025-09-24_22-48-51.jpg', '/images/photo_2025-09-24_22-47-27.jpg'],
          tags: ['교육기관', '간판', '내부']
        },
        {
          id: 7,
          category: 'beauty',
          title: '뷰티샵 현수막',
          description: '지역 축제 현수막 제작',
          image: '/images/photo_2025-09-24_22-47-27.jpg',
          images: ['/images/photo_2025-09-24_22-47-27.jpg', '/images/photo_2025-09-24_22-37-38.jpg'],
          tags: ['뷰티', '현수막', '축제']
        },
        {
          id: 8,
          category: 'construction',
          title: '건설회사 포스터',
          description: '대형 포스터 제작',
          image: '/images/photo_2025-09-24_22-37-38.jpg',
          images: ['/images/photo_2025-09-24_22-37-38.jpg', '/images/photo_2025-09-24_22-53-48.jpg'],
          tags: ['건설', '포스터', '대형']
        }
      ]
      setGalleryItems(defaultItems)
    }
  }, [])

  const categories = [
    { id: 'all', name: '전체' },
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


  const filteredItems = selectedCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory)

  return (
    <section id="gallery" className="bg-gray-50 section-padding scroll-mt-20">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            시공예시
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            청춘광고의 다양한 시공 사례와 제작 결과를 확인해보세요
          </p>
        </div>

        {/* 카테고리 필터 */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                selectedCategory === category.id
                  ? 'bg-primary-600 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-primary-50 hover:text-primary-600 shadow-md'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* 갤러리 그리드 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
            >
              {/* 이미지 */}
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button 
                      onClick={() => {
                        setSelectedItem(item)
                        setCurrentImageIndex(0)
                      }}
                      className="bg-white text-primary-600 px-4 py-2 rounded-lg font-medium hover:bg-primary-50 transition-colors"
                    >
                      자세히 보기
                    </button>
                  </div>
                </div>
              </div>

              {/* 콘텐츠 */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {item.description}
                </p>
                
                {/* 태그 */}
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-primary-100 text-primary-600 text-sm rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 더 많은 사례 보기 버튼 */}
        <div className="text-center mt-12">
          <button className="btn-primary text-lg px-8 py-4 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200">
            더 많은 작업 사례 보기
          </button>
        </div>
      </div>

      {/* 자세히 보기 모달 */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-6xl max-h-[90vh] overflow-hidden">
            <div className="flex justify-between items-center p-4 border-b">
              <h3 className="text-xl font-semibold text-gray-900">{selectedItem.title}</h3>
              <button
                onClick={() => setSelectedItem(null)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>
            
            <div className="p-6">
              {/* 메인 이미지 */}
              <div className="relative mb-6">
                <img
                  src={selectedItem.images?.[currentImageIndex] || selectedItem.image}
                  alt={selectedItem.title}
                  className="w-full h-96 object-cover rounded-lg"
                />
                
                {/* 이미지 네비게이션 */}
                {selectedItem.images && selectedItem.images.length > 1 && (
                  <>
                    <button
                      onClick={() => setCurrentImageIndex(prev => 
                        prev === 0 ? (selectedItem.images?.length || 1) - 1 : prev - 1
                      )}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75"
                    >
                      ←
                    </button>
                    <button
                      onClick={() => setCurrentImageIndex(prev => 
                        prev === (selectedItem.images?.length || 1) - 1 ? 0 : prev + 1
                      )}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75"
                    >
                      →
                    </button>
                  </>
                )}
                
                {/* 이미지 인디케이터 */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {(selectedItem.images || [selectedItem.image]).map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-3 h-3 rounded-full ${
                        index === currentImageIndex ? 'bg-white' : 'bg-white bg-opacity-50'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* 썸네일 그리드 */}
              {selectedItem.images && selectedItem.images.length > 1 && (
                <div className="grid grid-cols-4 md:grid-cols-6 gap-2 mb-6">
                  {selectedItem.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`relative overflow-hidden rounded-lg ${
                        index === currentImageIndex ? 'ring-2 ring-primary-500' : ''
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${selectedItem.title} ${index + 1}`}
                        className="w-full h-20 object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* 설명 및 태그 */}
              <div className="space-y-4">
                <p className="text-gray-700 text-lg">{selectedItem.description}</p>
                
                <div className="flex flex-wrap gap-2">
                  {selectedItem.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-primary-100 text-primary-600 text-sm rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
