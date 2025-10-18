'use client'

import { useState, useEffect } from 'react'

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)

  const [heroImages, setHeroImages] = useState<string[]>([])

  // Hero 이미지 로드
  useEffect(() => {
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
    }
  }, [])

  useEffect(() => {
    setIsVisible(true)
    
    // 자동 슬라이드
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length)
    }, 4000) // 4초마다 변경

    return () => clearInterval(interval)
  }, [heroImages.length])

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 배경 이미지 슬라이드 */}
      <div className="absolute inset-0 z-0">
        {heroImages.length > 0 ? (
          // 사진이 있을 때: 슬라이드 표시
          <>
            {heroImages.map((image, index) => (
              <div
                key={index}
                className={`absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ${
                  index === currentSlide ? 'opacity-100' : 'opacity-0'
                }`}
                style={{
                  backgroundImage: `url('${image}')`
                }}
              />
            ))}
            {/* 감성적인 오버레이 - 어두운 그라데이션만 */}
            <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-black/30 to-black/50"></div>
          </>
        ) : (
          // 사진이 없을 때: 파란색 그라데이션 배경
          <>
            <div className="w-full h-full bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800">
              {/* 간판/현수막 관련 배경 패턴 */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-20 left-10 w-32 h-8 bg-white rotate-12 rounded"></div>
                <div className="absolute top-40 right-20 w-24 h-6 bg-blue-300 rotate-[-12deg] rounded"></div>
                <div className="absolute bottom-32 left-1/4 w-28 h-7 bg-blue-400 rotate-6 rounded"></div>
                <div className="absolute bottom-20 right-1/3 w-20 h-5 bg-blue-500 rotate-[-8deg] rounded"></div>
                <div className="absolute top-1/2 left-1/2 w-36 h-9 bg-blue-600 rotate-[-15deg] rounded"></div>
              </div>
            </div>
            {/* 장식적 요소들 */}
            <div className="absolute top-20 right-10 w-2 h-2 bg-white rounded-full animate-ping"></div>
            <div className="absolute bottom-40 left-16 w-1 h-1 bg-blue-300 rounded-full animate-pulse"></div>
            <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 bg-blue-400 rounded-full animate-ping delay-1000"></div>
          </>
        )}
      </div>

      {/* 콘텐츠 */}
      <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            <span className="block">청춘광고</span>
            <span className="block text-2xl sm:text-3xl lg:text-4xl font-medium text-primary-200 mt-2">
              바쁘니까 사장이다
            </span>
          </h1>
          
          <p className="text-lg sm:text-xl text-gray-200 mb-8 max-w-2xl mx-auto leading-relaxed">
            LED간판, 플렉스 간판, 현수막, 실사출력 등<br />
            다양한 광고 제작 및 시공을 전문으로 하는<br />
            <span className="text-primary-200 font-semibold">신뢰할 수 있는 파트너</span>입니다
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="tel:010-9449-7906"
              className="bg-green-600 hover:bg-green-700 text-white text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center space-x-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span>📞 바로 전화걸기</span>
            </a>
            <a
              href="#contact"
              className="btn-primary text-lg px-8 py-4 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              문의하기
            </a>
            <a
              href="#services"
              className="btn-secondary text-lg px-8 py-4 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              서비스 보기
            </a>
          </div>
        </div>

      </div>

      {/* 슬라이드 인디케이터 - 사진이 있을 때만 표시 */}
      {heroImages.length > 0 && (
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? 'bg-white scale-125' 
                  : 'bg-white/50 hover:bg-white/80'
              }`}
              aria-label={`슬라이드 ${index + 1}로 이동`}
            />
          ))}
        </div>
      )}

      {/* 슬라이드 네비게이션 버튼 - 사진이 있을 때만 표시 */}
      {heroImages.length > 0 && (
        <>
          <button
            onClick={() => setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length)}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-black/30 hover:bg-black/50 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm"
            aria-label="이전 슬라이드"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <button
            onClick={() => setCurrentSlide((prev) => (prev + 1) % heroImages.length)}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-black/30 hover:bg-black/50 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm"
            aria-label="다음 슬라이드"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}
    </section>
  )
}
