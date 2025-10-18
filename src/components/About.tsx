'use client'

import { useState, useEffect } from 'react'

export default function About() {
  const [representativePhoto, setRepresentativePhoto] = useState<string>('/images/hi.png')

  useEffect(() => {
    // localStorage에서 대표사진 로드
    const savedPhoto = localStorage.getItem('representativePhoto')
    if (savedPhoto) {
      setRepresentativePhoto(savedPhoto)
    }
  }, [])
  return (
    <section id="about" className="bg-gray-50 section-padding scroll-mt-20">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            회사 소개
          </h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-600 mb-6">
              청춘광고는 고객의 성공을 위한 최고의 광고 솔루션을 제공합니다.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              청춘광고는 LED간판, 플렉스 간판, 현수막, 실사출력 등 다양한 광고 제작 및 시공을 전문으로 하며,
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              자체 스카이 장비를 보유한 신뢰할 수 있는 파트너입니다.
            </p>
            <p className="text-gray-700 leading-relaxed">
              고객의 비전을 현실로 만들어드리기 위해 최신 장비와 숙련된 기술진으로 
              최고 품질의 광고물을 제작하고 시공해드립니다.
            </p>
          </div>
        </div>

        {/* 특징 및 장점 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mr-4">
                <span className="text-primary-600 text-xl">🏗️</span>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">전문 시공</h4>
                <p className="text-gray-600">
                  자체 스카이 장비를 보유하여 안전하고 정확한 시공을 제공합니다.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mr-4">
                <span className="text-primary-600 text-xl">⚡</span>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">빠른 제작</h4>
                <p className="text-gray-600">
                  최신 장비와 숙련된 기술진으로 빠른 제작과 시공이 가능합니다.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mr-4">
                <span className="text-primary-600 text-xl">🎯</span>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">맞춤 제작</h4>
                <p className="text-gray-600">
                  고객의 요구사항에 맞는 맞춤형 광고물을 제작해드립니다.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mr-4">
                <span className="text-primary-600 text-xl">💎</span>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">고품질</h4>
                <p className="text-gray-600">
                  최고 품질의 재료와 정교한 제작으로 오래 지속되는 광고물을 만듭니다.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 대표사진과 연락처 정보 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch mb-16">
          {/* 대표사진 */}
          <div className="order-1">
            <div className="bg-white p-8 rounded-lg shadow-lg h-full flex flex-col">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">대표 소개</h3>
              <div className="relative flex-1">
                <img
                  src={representativePhoto}
                  alt="청춘광고 대표 이현규"
                  className="w-full h-80 object-contain bg-gray-100 rounded-lg"
                  onError={(e) => {
                    // 이미지 로드 실패 시 기본 이미지로 대체
                    e.currentTarget.src = '/images/cheongchun-logo.png'
                  }}
                />
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg">
                  <p className="text-sm font-semibold text-gray-900">대표: 이현규</p>
                  <p className="text-xs text-gray-600">청춘광고 대표</p>
                </div>
              </div>
            </div>
          </div>

          {/* 연락처 정보 */}
          <div className="order-2">
            <div className="bg-white p-8 rounded-lg shadow-lg h-full flex flex-col">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">연락처 정보</h3>
              <div className="space-y-4 flex-1">
                <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-primary-600 mr-4 text-xl">👤</span>
                  <span className="text-gray-700 font-medium">대표: 이현규</span>
                </div>
                <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-primary-600 mr-4 text-xl">📍</span>
                  <span className="text-gray-700">서울시 노원구 덕릉로141가길 17</span>
                </div>
                <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-primary-600 mr-4 text-xl">📞</span>
                  <a href="tel:02-2202-4933" className="text-gray-700 hover:text-primary-600 transition-colors font-medium">
                    02-2202-4933
                  </a>
                </div>
                <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-primary-600 mr-4 text-xl">📱</span>
                  <a href="tel:010-9449-7906" className="text-gray-700 hover:text-primary-600 transition-colors font-medium">
                    010-9449-7906
                  </a>
                </div>
                <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-primary-600 mr-4 text-xl">✉️</span>
                  <a href="mailto:heart7906@hanmail.net" className="text-gray-700 hover:text-primary-600 transition-colors font-medium">
                    heart7906@hanmail.net
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
