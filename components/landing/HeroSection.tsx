import Link from 'next/link';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center gradient-hero overflow-hidden">
      {/* 배경 장식 요소 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-16 h-16 bg-leaf-green/20 rounded-full blur-2xl" />
        <div className="absolute top-40 right-20 w-24 h-24 bg-sky-blue/20 rounded-full blur-3xl" />
        <div className="absolute bottom-40 left-1/4 w-20 h-20 bg-forest-green/10 rounded-full blur-2xl" />
      </div>

      <div className="container-section text-center relative z-10">
        {/* 메인 타이틀 */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-warm-black mb-6 animate-fade-in text-balance">
          당신의 유튜브,
          <br className="sm:hidden" />
          <span className="text-forest-green"> 얼마나 균형</span> 잡혀 있나요?
        </h1>

        {/* 서브타이틀 */}
        <p className="text-lg sm:text-xl text-mist-gray mb-10 max-w-2xl mx-auto animate-slide-up">
          최근 30개 영상으로 알아보는
          <br className="sm:hidden" />
          <span className="font-medium text-warm-black"> 정보 영양소 분석</span>
        </p>

        {/* CTA 버튼 */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8 animate-slide-up">
          <Link href="/input" className="btn-primary text-lg px-10 py-4">
            🚀 무료로 분석하기
          </Link>
        </div>

        {/* 안내 문구 */}
        <p className="text-sm text-mist-gray mb-12">
          ⚡ 100% 무료 | 로그인 불필요 | 3분 소요
        </p>

        {/* 예시 차트 이미지 영역 */}
        <div className="relative max-w-md mx-auto">
          <div className="bg-cream-white rounded-3xl shadow-card p-8 border border-soft-gray/50">
            {/* 간단한 레이더 차트 모킹 */}
            <div className="relative w-48 h-48 mx-auto">
              <svg viewBox="0 0 200 200" className="w-full h-full">
                {/* 배경 그리드 */}
                <polygon
                  points="100,20 180,80 150,170 50,170 20,80"
                  fill="none"
                  stroke="#E8E8E0"
                  strokeWidth="1"
                />
                <polygon
                  points="100,50 150,90 130,150 70,150 50,90"
                  fill="none"
                  stroke="#E8E8E0"
                  strokeWidth="1"
                />
                <polygon
                  points="100,80 120,100 110,130 90,130 80,100"
                  fill="none"
                  stroke="#E8E8E0"
                  strokeWidth="1"
                />

                {/* 데이터 영역 */}
                <polygon
                  points="100,40 160,85 135,155 65,145 45,85"
                  fill="rgba(107, 169, 108, 0.3)"
                  stroke="#6BA96C"
                  strokeWidth="2"
                />

                {/* 축 라벨 */}
                <text x="100" y="10" textAnchor="middle" className="text-xs fill-mist-gray">
                  엔터
                </text>
                <text x="190" y="85" textAnchor="start" className="text-xs fill-mist-gray">
                  지식
                </text>
                <text x="160" y="185" textAnchor="middle" className="text-xs fill-mist-gray">
                  자기계발
                </text>
                <text x="40" y="185" textAnchor="middle" className="text-xs fill-mist-gray">
                  긍정
                </text>
                <text x="5" y="85" textAnchor="start" className="text-xs fill-mist-gray">
                  비판
                </text>
              </svg>
            </div>

            <p className="text-center text-sm text-mist-gray mt-4">
              당신의 정보 영양소 균형 차트
            </p>
          </div>
        </div>
      </div>

      {/* 스크롤 유도 */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-slow">
        <div className="flex flex-col items-center gap-2 text-mist-gray">
          <span className="text-sm">더 알아보기</span>
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
