'use client'

export default function No1Banner() {
  return (
    <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 py-20 overflow-hidden">
      {/* 배경 패턴 */}
      <div className="absolute inset-0 opacity-30">
        <div className="w-full h-full" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>
      
      {/* 중앙 빛 효과 */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-yellow-400/20 rounded-full blur-3xl"></div>
      
      <div className="container-max relative z-10">
        <div className="text-center">
          {/* 금색 트로피 아이콘 */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="w-24 h-24 bg-gradient-to-b from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center shadow-2xl">
                <svg className="w-12 h-12 text-yellow-800" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
              {/* 금색 리본 효과 */}
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full animate-pulse"></div>
              <div className="absolute -bottom-1 -left-1 w-6 h-6 bg-yellow-300 rounded-full animate-pulse delay-100"></div>
            </div>
          </div>

          {/* 메인 타이틀 */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 mb-6 leading-tight">
            대한민국 No.1 간판
          </h1>
          
          {/* 서브 타이틀들 */}
          <div className="space-y-3 mb-12">
            <p className="text-xl sm:text-2xl text-white font-medium">
              매출을 100% 끌어올리는
            </p>
            <p className="text-xl sm:text-2xl text-white font-medium">
              대한민국에서 가장 특별한 간판
            </p>
          </div>

          {/* 특징 카드들 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* 디자인 연구소 운영 */}
            <div className="bg-gradient-to-br from-blue-800/50 to-blue-900/50 backdrop-blur-sm border-2 border-yellow-400/30 rounded-xl p-6 hover:border-yellow-400/60 transition-all duration-300">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-yellow-800" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">디자인 연구소 운영</h3>
                <div className="space-y-2 text-sm text-gray-200">
                  <p>브랜드 매니저(BM), 사인디자인 매니저(SM)</p>
                  <p>기업 부설 디자인 연구 인증</p>
                </div>
              </div>
            </div>

            {/* 품질 중심 제작공정 */}
            <div className="bg-gradient-to-br from-blue-800/50 to-blue-900/50 backdrop-blur-sm border-2 border-yellow-400/30 rounded-xl p-6 hover:border-yellow-400/60 transition-all duration-300">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-yellow-800" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">품질 중심 제작공정</h3>
                <div className="space-y-2 text-sm text-gray-200">
                  <p>최정상 장인이 직접 용접, 도색하는</p>
                  <p>고품질 중심의 간판 제작 시스템</p>
                </div>
              </div>
            </div>

            {/* 긴급출동 크레인 */}
            <div className="bg-gradient-to-br from-blue-800/50 to-blue-900/50 backdrop-blur-sm border-2 border-yellow-400/30 rounded-xl p-6 hover:border-yellow-400/60 transition-all duration-300">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-yellow-800" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9m0 0l3-9m-3 9a5.002 5.002 0 01-6.001 0M21 6l-3 1m0 0l3 9a5.002 5.002 0 01-6.001 0M18 7l-3 9m0 0l-3-9"/>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">긴급출동 크레인</h3>
                <div className="space-y-2 text-sm text-gray-200">
                  <p>긴급 출동 트럭 5대, 크레인 3대 직접 운영</p>
                  <p>7년차 숙련자가 직접 설치</p>
                </div>
              </div>
            </div>
          </div>

          {/* 연결선 효과 */}
          <div className="hidden md:flex justify-center items-center mt-8 space-x-4">
            <div className="w-8 h-0.5 bg-yellow-400"></div>
            <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
            <div className="w-8 h-0.5 bg-yellow-400"></div>
            <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
            <div className="w-8 h-0.5 bg-yellow-400"></div>
          </div>
        </div>
      </div>

      {/* 하단 금색 파티클 효과 */}
      <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-yellow-400/10 to-transparent"></div>
    </section>
  )
}