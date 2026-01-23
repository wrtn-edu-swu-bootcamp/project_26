export function ExampleResult() {
  return (
    <section className="bg-soft-gray/30 py-12 sm:py-16 md:py-20 lg:py-24">
      <div className="container-section">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-warm-black text-center mb-4">이런 결과를 받아볼 수 있어요</h2>
        <p className="text-base sm:text-lg text-mist-gray text-center mb-8 sm:mb-12">
          실제 분석 결과 예시를 확인해보세요
        </p>

        <div className="max-w-lg mx-auto px-4">
          {/* 결과 카드 미리보기 */}
          <div className="bg-gradient-to-br from-forest-green to-deep-forest rounded-2xl sm:rounded-3xl p-6 sm:p-8 text-cream-white shadow-hover">
            {/* 상단: 점수 */}
            <div className="text-center mb-5 sm:mb-6">
              <p className="text-leaf-green text-xs sm:text-sm mb-2">균형 점수</p>
              <div className="flex items-center justify-center gap-2">
                <span className="text-5xl sm:text-6xl font-bold font-heading">72</span>
                <span className="text-xl sm:text-2xl">점</span>
              </div>
              <div className="flex justify-center gap-1 mt-2">
                {[1, 2, 3, 4].map((star) => (
                  <span key={star} className="text-cream-yellow text-lg sm:text-xl">
                    ⭐
                  </span>
                ))}
                <span className="text-cream-white/50 text-lg sm:text-xl">☆</span>
              </div>
              <p className="text-leaf-green text-xs sm:text-sm mt-2">
                상위 30%의 균형잡힌 시청자
              </p>
            </div>

            <div className="border-t border-cream-white/20 my-5 sm:my-6" />

            {/* 중단: 성향 타입 */}
            <div className="text-center mb-5 sm:mb-6">
              <p className="text-leaf-green text-xs sm:text-sm mb-2">나의 시청 성향</p>
              <p className="text-2xl sm:text-3xl font-bold">
                &ldquo;지식 탐구자&rdquo; 📚
              </p>
              <p className="text-cream-white/80 text-xs sm:text-sm mt-2">
                깊이 있는 지식 콘텐츠를 선호하는 당신!
                <br />
                심층 학습의 달인이에요.
              </p>
            </div>

            <div className="border-t border-cream-white/20 my-5 sm:my-6" />

            {/* 하단: 배지 */}
            <div className="text-center">
              <p className="text-leaf-green text-xs sm:text-sm mb-2 sm:mb-3">획득한 배지</p>
              <div className="flex justify-center gap-2 sm:gap-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-cream-white/20 rounded-full flex items-center justify-center text-xl sm:text-2xl">
                  🏆
                </div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-cream-white/20 rounded-full flex items-center justify-center text-xl sm:text-2xl">
                  ⚖️
                </div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-cream-white/20 rounded-full flex items-center justify-center text-xl sm:text-2xl">
                  🌈
                </div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-cream-white/10 rounded-full flex items-center justify-center text-lg sm:text-xl text-cream-white/30">
                  🔒
                </div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-cream-white/10 rounded-full flex items-center justify-center text-lg sm:text-xl text-cream-white/30">
                  🔒
                </div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-cream-white/10 rounded-full flex items-center justify-center text-lg sm:text-xl text-cream-white/30">
                  🔒
                </div>
              </div>
              <p className="text-cream-white/60 text-xs sm:text-sm mt-2 sm:mt-3">3/6개 획득</p>
            </div>
          </div>

          {/* 하단 안내 */}
          <p className="text-center text-mist-gray text-xs sm:text-sm mt-4 sm:mt-6">
            * 실제 분석 시 더 상세한 차트와 인사이트를 확인할 수 있어요
          </p>
        </div>
      </div>
    </section>
  );
}
