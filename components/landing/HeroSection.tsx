import Link from 'next/link';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center gradient-hero overflow-hidden">
      {/* 배경 장식 요소 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* 배경 블러 */}
        <div className="absolute top-20 left-10 w-16 h-16 bg-leaf-green/20 rounded-full blur-2xl" />
        <div className="absolute top-40 right-20 w-24 h-24 bg-sky-blue/20 rounded-full blur-3xl" />
        <div className="absolute bottom-40 left-1/4 w-20 h-20 bg-forest-green/10 rounded-full blur-2xl" />
        
        {/* 떠다니는 나뭇잎 */}
        <div className="absolute top-20 left-[10%] animate-float opacity-20">
          <span className="text-3xl sm:text-4xl">🍃</span>
        </div>
        <div className="absolute top-40 right-[15%] animate-float-slow opacity-15" style={{ animationDelay: '1s' }}>
          <span className="text-2xl sm:text-3xl">🍃</span>
        </div>
        <div className="absolute top-60 left-[20%] animate-float opacity-10" style={{ animationDelay: '2s' }}>
          <span className="text-3xl">🍃</span>
        </div>
        <div className="absolute bottom-40 right-[25%] animate-float-slow opacity-15" style={{ animationDelay: '3s' }}>
          <span className="text-2xl">🍃</span>
        </div>
        
        {/* 구름 애니메이션 */}
        <div className="absolute top-10 animate-cloud opacity-30">
          <span className="text-4xl sm:text-5xl">☁️</span>
        </div>
        <div className="absolute top-32 animate-cloud-slow opacity-20" style={{ animationDelay: '5s' }}>
          <span className="text-3xl sm:text-4xl">☁️</span>
        </div>
      </div>

      <div className="container-section text-center relative z-10">
        {/* 메인 타이틀 */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-warm-black mb-4 md:mb-6 animate-fade-in text-balance px-4">
          당신의 유튜브,
          <br className="sm:hidden" />
          <span className="text-forest-green"> 얼마나 균형</span> 잡혀 있나요?
        </h1>

        {/* 서브타이틀 */}
        <p className="text-base sm:text-lg md:text-xl text-mist-gray mb-8 md:mb-10 max-w-2xl mx-auto animate-slide-up px-4">
          최근 30개 영상으로 알아보는
          <br className="sm:hidden" />
          <span className="font-medium text-warm-black"> 정보 영양소 분석</span>
        </p>

        {/* CTA 버튼 */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6 md:mb-8 animate-slide-up px-4">
          <Link href="/input" className="btn-primary text-base sm:text-lg px-8 sm:px-10 py-3 sm:py-4 w-full sm:w-auto max-w-xs sm:max-w-none">
            🚀 무료로 분석하기
          </Link>
        </div>

        {/* 안내 문구 */}
        <p className="text-xs sm:text-sm text-mist-gray mb-8 md:mb-12 px-4">
          ⚡ 100% 무료 | 로그인 불필요 | 3분 소요
        </p>

        {/* 예시 차트 이미지 영역 */}
        <div className="relative max-w-md mx-auto px-4">
          <div className="bg-cream-white rounded-2xl md:rounded-3xl shadow-card p-4 sm:p-6 md:p-8 border border-soft-gray/50">
            {/* 간단한 레이더 차트 모킹 */}
            <div className="relative w-36 h-36 sm:w-48 sm:h-48 mx-auto">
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

            <p className="text-center text-xs sm:text-sm text-mist-gray mt-3 sm:mt-4">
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
