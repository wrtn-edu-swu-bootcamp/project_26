import Link from 'next/link';

export function FinalCTA() {
  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24">
      <div className="container-section">
        <div className="max-w-2xl mx-auto text-center px-4">
          {/* 메인 메시지 */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-warm-black mb-3 sm:mb-4">
            지금 바로
            <br className="sm:hidden" />
            <span className="text-forest-green"> 분석받아보세요!</span>
          </h2>
          <p className="text-base sm:text-lg text-mist-gray mb-6 sm:mb-8">
            당신의 YouTube 시청 습관을 객관적으로 확인하고
            <br className="hidden sm:block" />
            균형잡힌 정보 소비를 시작하세요
          </p>

          {/* CTA 버튼 */}
          <Link
            href="/input"
            className="btn-primary inline-flex items-center gap-2 text-base sm:text-lg md:text-xl px-8 sm:px-10 md:px-12 py-4 sm:py-5 mb-5 sm:mb-6 w-full sm:w-auto max-w-sm sm:max-w-none"
          >
            🚀 무료로 분석 시작하기
          </Link>

          {/* 안내 문구 */}
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 text-xs sm:text-sm text-mist-gray">
            <span className="flex items-center gap-1">
              <svg
                className="w-3 h-3 sm:w-4 sm:h-4 text-forest-green flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              100% 무료
            </span>
            <span className="flex items-center gap-1">
              <svg
                className="w-4 h-4 text-forest-green"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              로그인 불필요
            </span>
            <span className="flex items-center gap-1">
              <svg
                className="w-4 h-4 text-forest-green"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              3분 소요
            </span>
          </div>

          {/* 사용자 카운트 (미래 확장용) */}
          <p className="text-xs sm:text-sm text-mist-gray mt-6 sm:mt-8">
            이미{' '}
            <span className="font-medium text-warm-black">1,000+명</span>이
            분석을 완료했어요
          </p>
        </div>
      </div>
    </section>
  );
}
