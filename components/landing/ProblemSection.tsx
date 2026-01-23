export function ProblemSection() {
  const problems = [
    {
      icon: '🔄',
      text: 'YouTube 추천 영상만 계속 보게 된다',
    },
    {
      icon: '📺',
      text: '비슷한 주제의 영상만 반복해서 시청한다',
    },
    {
      icon: '🤔',
      text: '내가 어떤 콘텐츠를 주로 보는지 모르겠다',
    },
  ];

  return (
    <section className="bg-soft-gray/30 py-12 sm:py-16 md:py-20 lg:py-24">
      <div className="container-section">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-warm-black text-center mb-4">이런 경험 있으신가요?</h2>

        <div className="max-w-2xl mx-auto space-y-3 sm:space-y-4 mb-8 sm:mb-12">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="flex items-center gap-3 sm:gap-4 bg-cream-white rounded-xl sm:rounded-2xl p-4 sm:p-5 shadow-card"
            >
              <span className="text-xl sm:text-2xl flex-shrink-0">{problem.icon}</span>
              <div className="flex items-center gap-2 sm:gap-3 flex-1">
                <svg
                  className="w-5 h-5 sm:w-6 sm:h-6 text-forest-green flex-shrink-0"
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
                <span className="text-sm sm:text-base text-warm-black">{problem.text}</span>
              </div>
            </div>
          ))}
        </div>

        {/* 결론 */}
        <div className="text-center">
          <div className="inline-block bg-cream-yellow/50 rounded-xl sm:rounded-2xl px-6 sm:px-8 py-3 sm:py-4">
            <p className="text-base sm:text-lg text-warm-black">
              이는{' '}
              <span className="font-bold text-deep-forest">
                &apos;필터 버블&apos;
              </span>{' '}
              현상입니다
            </p>
            <p className="text-xs sm:text-sm text-mist-gray mt-1 sm:mt-2">
              추천 알고리즘이 비슷한 콘텐츠만 보여주어 시야가 좁아지는 현상
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
