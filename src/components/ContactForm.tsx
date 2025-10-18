'use client'

import { useState } from 'react'

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const services = [
    'LED 간판',
    '플렉스 간판',
    '실사출력',
    '현수막',
    '간판 제작 및 시공',
    '기타 문의'
  ]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      // 이메일 내용 구성
      const subject = `[청춘광고] 문의 - ${formData.name}님`
      const body = `
문의자 정보:
- 이름: ${formData.name}
- 연락처: ${formData.phone}
- 이메일: ${formData.email || '미입력'}
- 문의 서비스: ${formData.service || '미선택'}

문의 내용:
${formData.message}

---
청춘광고 홈페이지에서 발송된 문의입니다.
      `.trim()
      
      // 이메일 클라이언트로 전송
      const mailtoLink = `mailto:heart7906@hanmail.net?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      window.open(mailtoLink)
      
      // 시뮬레이션으로 성공 처리
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setIsSubmitting(false)
      setIsSubmitted(true)
      
      // 폼 초기화
      setFormData({
        name: '',
        phone: '',
        email: '',
        service: '',
        message: ''
      })
      
    } catch (error) {
      console.error('이메일 전송 실패:', error)
      setIsSubmitting(false)
      alert('문의 전송에 실패했습니다. 다시 시도해주세요.')
    }
  }

  if (isSubmitted) {
    return (
      <section id="contact" className="bg-gray-50 section-padding scroll-mt-20">
        <div className="container-max">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">이메일이 열렸습니다!</h3>
              <p className="text-gray-600 mb-6">
                이메일 클라이언트에서 내용을 확인하고 전송해주세요.<br/>
                빠른 시일 내에 연락드리겠습니다. 감사합니다.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="btn-primary"
              >
                새 문의 작성하기
              </button>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="contact" className="bg-gray-50 section-padding scroll-mt-20">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            견적 & 문의
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            궁금한 점이 있으시거나 견적이 필요하시면 언제든지 연락주세요
          </p>
        </div>

        {/* 전화 문의 버튼들 */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 대표전화 */}
            <a
              href="tel:02-2202-4933"
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 text-center group"
            >
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-colors">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">대표전화</h3>
              <p className="text-2xl font-bold text-blue-600 mb-2">02-2202-4933</p>
              <p className="text-gray-600">클릭하여 바로 전화걸기</p>
            </a>

            {/* 휴대폰 */}
            <a
              href="tel:010-9449-7906"
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 text-center group"
            >
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-green-200 transition-colors">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">휴대폰</h3>
              <p className="text-2xl font-bold text-green-600 mb-2">010-9449-7906</p>
              <p className="text-gray-600">클릭하여 바로 전화걸기</p>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* 문의 폼 */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">이메일 문의</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  이름 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                  placeholder="이름을 입력해주세요"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  연락처 <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                  placeholder="연락처를 입력해주세요"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  이메일
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                  placeholder="이메일을 입력해주세요"
                />
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                  문의 서비스
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                >
                  <option value="">서비스를 선택해주세요</option>
                  {services.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  문의내용 <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors resize-none"
                  placeholder="문의내용을 자세히 입력해주세요"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-primary text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? '문의 접수 중...' : '문의하기'}
              </button>
            </form>
          </div>

          {/* 연락처 정보 */}
          <div className="space-y-8">
            {/* 기본 연락처 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">연락처 정보</h3>
              <div className="space-y-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mr-4">
                    <span className="text-primary-600 text-xl">📞</span>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">대표번호</div>
                    <a href="tel:02-2202-4933" className="text-primary-600 hover:text-primary-700 transition-colors">
                      02-2202-4933
                    </a>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mr-4">
                    <span className="text-primary-600 text-xl">📱</span>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">휴대폰</div>
                    <a href="tel:010-9449-7906" className="text-primary-600 hover:text-primary-700 transition-colors">
                      010-9449-7906
                    </a>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mr-4">
                    <span className="text-primary-600 text-xl">✉️</span>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">이메일</div>
                    <a href="mailto:heart7906@hanmail.net" className="text-primary-600 hover:text-primary-700 transition-colors">
                      heart7906@hanmail.net
                    </a>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mr-4">
                    <span className="text-primary-600 text-xl">📍</span>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">주소</div>
                    <div className="text-gray-600">
                      서울시 노원구 덕릉로141가길 17
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 영업시간 */}
            <div className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">영업시간</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>평일</span>
                  <span>09:00 - 18:00</span>
                </div>
                <div className="flex justify-between">
                  <span>토요일</span>
                  <span>09:00 - 15:00</span>
                </div>
                <div className="flex justify-between">
                  <span>일요일</span>
                  <span>휴무</span>
                </div>
              </div>
              <div className="mt-6 p-4 bg-white/20 rounded-lg">
                <p className="text-sm">
                  <strong>긴급 문의:</strong> 24시간 접수 가능<br />
                  빠른 시일 내에 연락드리겠습니다.
                </p>
              </div>
            </div>

            {/* 서비스 특징 */}
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">서비스 특징</h3>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex items-center">
                  <span className="text-primary-600 mr-2">✓</span>
                  무료 현장 견적 및 상담
                </li>
                <li className="flex items-center">
                  <span className="text-primary-600 mr-2">✓</span>
                  자체 스카이 장비 보유
                </li>
                <li className="flex items-center">
                  <span className="text-primary-600 mr-2">✓</span>
                  빠른 제작 및 시공
                </li>
                <li className="flex items-center">
                  <span className="text-primary-600 mr-2">✓</span>
                  A/S 보장 및 유지보수
                </li>
                <li className="flex items-center">
                  <span className="text-primary-600 mr-2">✓</span>
                  경쟁력 있는 가격
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
