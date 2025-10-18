export default function News() {
  const newsItems = [
    {
      id: 1,
      title: '2024년 신년 맞이 특별 할인 이벤트',
      content: '새해를 맞아 LED 간판, 플렉스 간판 제작 시 20% 할인 혜택을 제공합니다.',
      date: '2024-01-15',
      type: 'event',
      isNew: true
    },
    {
      id: 2,
      title: '스카이 장비 신규 도입 완료',
      content: '더욱 안전하고 효율적인 고층 시공을 위해 최신 스카이 장비를 도입했습니다.',
      date: '2024-01-10',
      type: 'news',
      isNew: false
    },
    {
      id: 3,
      title: '겨울철 시공 일정 안내',
      content: '겨울철 기온 저하로 인한 시공 일정 조정 및 안전 수칙을 안내드립니다.',
      date: '2024-01-05',
      type: 'notice',
      isNew: false
    },
    {
      id: 4,
      title: '고객 만족도 조사 결과',
      content: '2023년 고객 만족도 조사에서 95%의 만족도를 기록했습니다. 감사합니다.',
      date: '2023-12-28',
      type: 'news',
      isNew: false
    },
    {
      id: 5,
      title: '연말연시 휴무 안내',
      content: '12월 30일부터 1월 2일까지 연말연시 휴무입니다. 양해 부탁드립니다.',
      date: '2023-12-25',
      type: 'notice',
      isNew: false
    },
    {
      id: 6,
      title: '새로운 LED 기술 도입',
      content: '더욱 밝고 에너지 효율적인 LED 기술을 도입하여 고품질 간판을 제작합니다.',
      date: '2023-12-20',
      type: 'news',
      isNew: false
    }
  ]

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'event':
        return 'bg-red-100 text-red-600'
      case 'news':
        return 'bg-blue-100 text-blue-600'
      case 'notice':
        return 'bg-green-100 text-green-600'
      default:
        return 'bg-gray-100 text-gray-600'
    }
  }

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'event':
        return '이벤트'
      case 'news':
        return '뉴스'
      case 'notice':
        return '공지사항'
      default:
        return '기타'
    }
  }

  return (
    <section id="news" className="bg-white section-padding">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            뉴스 & 공지사항
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            청춘광고의 최신 소식과 중요한 공지사항을 확인하세요
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 최신 뉴스 (메인) */}
          <div className="lg:col-span-2">
            <div className="space-y-6">
              {newsItems.slice(0, 4).map((item) => (
                <article
                  key={item.id}
                  className="group bg-gray-50 rounded-xl p-6 hover:bg-white hover:shadow-lg transition-all duration-300 border border-gray-200 hover:border-primary-200"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(item.type)}`}>
                        {getTypeLabel(item.type)}
                      </span>
                      {item.isNew && (
                        <span className="px-2 py-1 bg-primary-600 text-white text-xs font-bold rounded-full">
                          NEW
                        </span>
                      )}
                    </div>
                    <time className="text-sm text-gray-500">
                      {new Date(item.date).toLocaleDateString('ko-KR')}
                    </time>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                    {item.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {item.content}
                  </p>
                  
                  <div className="mt-4 flex items-center text-primary-600 font-medium group-hover:text-primary-700 transition-colors">
                    <span className="text-sm">자세히 보기</span>
                    <svg className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </article>
              ))}
            </div>

            {/* 더 보기 버튼 */}
            <div className="mt-8 text-center">
              <button className="btn-primary text-lg px-8 py-4 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200">
                모든 뉴스 보기
              </button>
            </div>
          </div>

          {/* 사이드바 */}
          <div className="space-y-8">
            {/* 빠른 연락처 */}
            <div className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-xl p-6 text-white">
              <h3 className="text-xl font-bold mb-4">빠른 문의</h3>
              <p className="text-primary-100 mb-6">
                언제든지 연락주세요. 빠른 상담을 도와드리겠습니다.
              </p>
              <div className="space-y-3">
                <a
                  href="tel:02-2202-4933"
                  className="flex items-center bg-white/20 hover:bg-white/30 rounded-lg p-3 transition-colors"
                >
                  <span className="text-2xl mr-3">📞</span>
                  <div>
                    <div className="font-medium">02-2202-4933</div>
                    <div className="text-sm text-primary-100">대표번호</div>
                  </div>
                </a>
                <a
                  href="tel:010-9449-7906"
                  className="flex items-center bg-white/20 hover:bg-white/30 rounded-lg p-3 transition-colors"
                >
                  <span className="text-2xl mr-3">📱</span>
                  <div>
                    <div className="font-medium">010-9449-7906</div>
                    <div className="text-sm text-primary-100">휴대폰</div>
                  </div>
                </a>
              </div>
            </div>

            {/* 최근 작업 일정 */}
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">최근 작업 일정</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-700">LED 간판 시공</span>
                  <span className="text-sm text-gray-500">1월 20일</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-700">현수막 제작</span>
                  <span className="text-sm text-gray-500">1월 18일</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-700">플렉스 간판</span>
                  <span className="text-sm text-gray-500">1월 15일</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-gray-700">실사출력</span>
                  <span className="text-sm text-gray-500">1월 12일</span>
                </div>
              </div>
            </div>

            {/* 서비스 안내 */}
            <div className="bg-primary-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">서비스 안내</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-center">
                  <span className="text-primary-600 mr-2">✓</span>
                  무료 현장 견적
                </li>
                <li className="flex items-center">
                  <span className="text-primary-600 mr-2">✓</span>
                  빠른 제작 및 시공
                </li>
                <li className="flex items-center">
                  <span className="text-primary-600 mr-2">✓</span>
                  A/S 보장
                </li>
                <li className="flex items-center">
                  <span className="text-primary-600 mr-2">✓</span>
                  자체 스카이 장비
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
