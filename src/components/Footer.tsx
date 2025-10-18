import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-secondary-900 text-white">
      <div className="container-max section-padding">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* 회사 정보 */}
          <div>
            <h3 className="text-2xl font-bold text-primary-400 mb-4">청춘광고</h3>
            <p className="text-gray-300 mb-4">
              바쁘니까 사장이다
            </p>
            <div className="space-y-2 text-sm text-gray-300">
              <p>대표: 이현규</p>
              <p>주소: 서울시 노원구 덕릉로141가길 17</p>
              <p>전화: 02-2202-4933</p>
              <p>휴대폰: 010-9449-7906</p>
              <p>이메일: heart7906@hanmail.net</p>
            </div>
          </div>

          {/* 서비스 */}
          <div>
            <h4 className="text-lg font-semibold mb-4">주요 서비스</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>LED 간판 제작 및 시공</li>
              <li>플렉스 간판</li>
              <li>실사출력</li>
              <li>현수막 제작</li>
              <li>스카이 장비 보유</li>
            </ul>
          </div>

          {/* 연락처 */}
          <div>
            <h4 className="text-lg font-semibold mb-4">문의하기</h4>
            <p className="text-gray-300 mb-4 text-sm">
              언제든지 연락주세요. 빠른 상담을 도와드리겠습니다.
            </p>
            <div className="space-y-2">
              <a
                href="tel:02-2202-4933"
                className="block text-primary-400 hover:text-primary-300 transition-colors duration-200"
              >
                📞 02-2202-4933
              </a>
              <a
                href="tel:010-9449-7906"
                className="block text-primary-400 hover:text-primary-300 transition-colors duration-200"
              >
                📱 010-9449-7906
              </a>
              <a
                href="mailto:heart7906@hanmail.net"
                className="block text-primary-400 hover:text-primary-300 transition-colors duration-200"
              >
                ✉️ heart7906@hanmail.net
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2024 청춘광고. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
