'use client'

import { useState, useEffect } from 'react'

interface ServiceItem {
  id: number
  title: string
  description: string
  features: string[]
  icon: string
  color: string
}

export default function Services() {
  const [services, setServices] = useState<ServiceItem[]>([])
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null)

  useEffect(() => {
    // localStorage에서 서비스 데이터 로드
    const savedServices = localStorage.getItem('services')
    if (savedServices) {
      setServices(JSON.parse(savedServices))
    } else {
      // 기본 데이터
      const defaultServices: ServiceItem[] = [
        {
          id: 1,
          title: 'LED간판',
          description: '밝고 선명한 LED 간판으로 고객의 눈에 띄는 광고를 만들어드립니다.',
          features: ['에너지 효율적', '밝고 선명한 디스플레이', '오래 지속되는 내구성', '다양한 색상과 효과'],
          icon: '💡',
          color: 'from-yellow-400 to-orange-500'
        },
        {
          id: 2,
          title: '플렉스간판',
          description: '유연하고 다양한 형태로 제작 가능한 플렉스 간판을 제공합니다.',
          features: ['유연한 형태 제작', '가벼운 무게', '쉬운 설치', '다양한 크기'],
          icon: '📋',
          color: 'from-blue-400 to-blue-600'
        },
        {
          id: 3,
          title: '아크릴간판',
          description: '투명하고 고급스러운 아크릴 간판으로 세련된 디자인을 구현합니다.',
          features: ['투명한 디자인', '고급스러운 외관', '내구성 우수', '다양한 색상'],
          icon: '🔮',
          color: 'from-cyan-400 to-cyan-600'
        },
        {
          id: 4,
          title: '현수막',
          description: '이벤트와 행사에 최적화된 현수막을 제작해드립니다.',
          features: ['빠른 제작', '경제적 가격', '다양한 크기', '쉬운 설치'],
          icon: '🏷️',
          color: 'from-red-400 to-red-600'
        }
      ]
      setServices(defaultServices)
      localStorage.setItem('services', JSON.stringify(defaultServices))
    }
  }, [])

  return (
    <section id="services" className="bg-white section-padding scroll-mt-20">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            주요업무
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            LED간판, 플렉스간판, 아크릴간판, 현수막 등 전문적인 광고 제작 및 시공
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              onClick={() => setSelectedService(service)}
              className="group bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden cursor-pointer"
            >
              {/* 아이콘 배경 */}
              <div className={`h-32 bg-gradient-to-r ${service.color} flex items-center justify-center`}>
                <span className="text-6xl opacity-90">{service.icon}</span>
              </div>

              {/* 콘텐츠 */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {service.description}
                </p>
                
                {/* 특징 리스트 */}
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                      <span className="text-primary-500 mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* 호버 효과를 위한 그라데이션 오버레이 */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500/0 to-primary-600/0 group-hover:from-primary-500/5 group-hover:to-primary-600/5 transition-all duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>

        {/* CTA 섹션 */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              맞춤형 광고 솔루션이 필요하신가요?
            </h3>
            <p className="text-lg mb-6 opacity-90">
              전문 상담을 통해 최적의 광고 전략을 제안해드립니다
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#contact"
                className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors duration-200"
              >
                견적의뢰
              </a>
              <a
                href="tel:02-2202-4933"
                className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors duration-200"
              >
                전화 문의
              </a>
            </div>
          </div>
        </div>

        {/* 서비스 상세 모달 */}
        {selectedService && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-hidden">
              <div className="flex justify-between items-center p-6 border-b">
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 bg-gradient-to-r ${selectedService.color} rounded-lg flex items-center justify-center`}>
                    <span className="text-2xl">{selectedService.icon}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">{selectedService.title}</h3>
                </div>
                <button
                  onClick={() => setSelectedService(null)}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>

              <div className="p-6 overflow-y-auto max-h-[60vh]">
                {/* 서비스 설명 */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">서비스 개요</h4>
                  <p className="text-gray-700 leading-relaxed">{selectedService.description}</p>
                </div>

                {/* 주요 특징 */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">주요 특징</h4>
                  <ul className="space-y-3">
                    {selectedService.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <svg className="w-5 h-5 text-primary-500 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 추가 정보 (서비스별 상세 설명) */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">상세 정보</h4>
                  <div className="bg-gray-50 rounded-lg p-4">
                    {selectedService.title === 'LED간판' && (
                      <div className="space-y-2 text-sm text-gray-700">
                        <p>• <strong>소비전력:</strong> 기존 네온사인 대비 70% 절약</p>
                        <p>• <strong>수명:</strong> 50,000시간 이상 (약 10년)</p>
                        <p>• <strong>색상:</strong> 1,677만 색상 표현 가능</p>
                        <p>• <strong>제작기간:</strong> 3-7일 (디자인에 따라 상이)</p>
                        <p>• <strong>시공:</strong> 전문 시공팀 직접 설치</p>
                      </div>
                    )}
                    {selectedService.title === '플렉스간판' && (
                      <div className="space-y-2 text-sm text-gray-700">
                        <p>• <strong>재질:</strong> PVC, 아크릴, 메탈 등 다양한 소재</p>
                        <p>• <strong>두께:</strong> 0.3mm ~ 3mm 선택 가능</p>
                        <p>• <strong>인쇄:</strong> UV 잉크젯, 실크스크린 등</p>
                        <p>• <strong>내구성:</strong> 실외 3-5년, 실내 5-7년</p>
                        <p>• <strong>특징:</strong> 가벼워 설치 용이, 다양한 형태 제작 가능</p>
                      </div>
                    )}
                    {selectedService.title === '아크릴간판' && (
                      <div className="space-y-2 text-sm text-gray-700">
                        <p>• <strong>재질:</strong> 고품질 아크릴 (PMMA)</p>
                        <p>• <strong>두께:</strong> 3mm ~ 20mm</p>
                        <p>• <strong>가공:</strong> 레이저 커팅, CNC 가공</p>
                        <p>• <strong>표면처리:</strong> 연마, 폴리싱, 코팅</p>
                        <p>• <strong>특징:</strong> 투명도 92% 이상, 내구성 우수</p>
                      </div>
                    )}
                    {selectedService.title === '현수막' && (
                      <div className="space-y-2 text-sm text-gray-700">
                        <p>• <strong>재질:</strong> PVC, 메쉬, 천 등</p>
                        <p>• <strong>크기:</strong> 최대 3m × 10m</p>
                        <p>• <strong>인쇄:</strong> 고해상도 디지털 인쇄</p>
                        <p>• <strong>마감:</strong> 고리, 구멍, 테이프 등</p>
                        <p>• <strong>특징:</strong> 빠른 제작, 경제적 가격</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* 견적 문의 버튼 */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href="#contact"
                    onClick={() => setSelectedService(null)}
                    className="flex-1 bg-primary-600 hover:bg-primary-700 text-white text-center font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
                  >
                    견적 문의하기
                  </a>
                  <a
                    href="tel:02-2202-4933"
                    className="flex-1 border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white text-center font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
                  >
                    전화 상담
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
