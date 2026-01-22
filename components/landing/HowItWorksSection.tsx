export function HowItWorksSection() {
  const steps = [
    {
      step: 1,
      icon: '📝',
      title: '입력',
      description: '최근 시청한 YouTube 영상 URL 30개를 입력해주세요',
      detail: 'URL을 복사해서 붙여넣기만 하면 끝!',
    },
    {
      step: 2,
      icon: '🤖',
      title: '분석',
      description: 'AI가 자동으로 3축(주제/관점/유형)으로 분류해요',
      detail: 'Gemini AI가 85-90% 정확도로 분석',
    },
    {
      step: 3,
      icon: '📊',
      title: '확인',
      description: '정보 영양소 차트로 내 시청 패턴을 확인하세요',
      detail: '부족한 영역의 키워드도 추천받아요',
    },
  ];

  return (
    <section className="bg-soft-gray/30 py-16 md:py-24">
      <div className="container-section">
        <h2 className="section-title">
          <span className="text-forest-green">3단계</span>로 간단하게
          <br className="sm:hidden" /> 분석받으세요
        </h2>
        <p className="section-subtitle">
          복잡한 과정 없이 빠르게 시작할 수 있어요
        </p>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((item, index) => (
              <div key={index} className="relative">
                {/* 연결선 (데스크탑에서만) */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-[calc(50%+40px)] w-[calc(100%-80px)] h-0.5 bg-soft-gray" />
                )}

                <div className="flex flex-col items-center text-center">
                  {/* 스텝 번호 */}
                  <div className="relative mb-4">
                    <div className="w-24 h-24 bg-cream-white rounded-full shadow-card flex items-center justify-center text-4xl">
                      {item.icon}
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-forest-green text-cream-white rounded-full flex items-center justify-center font-bold text-sm">
                      {item.step}
                    </div>
                  </div>

                  {/* 내용 */}
                  <h3 className="text-xl font-bold text-warm-black mb-2">
                    {item.title}
                  </h3>
                  <p className="text-warm-black mb-1">{item.description}</p>
                  <p className="text-sm text-mist-gray">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>

          {/* 소요 시간 */}
          <div className="text-center mt-12">
            <span className="inline-flex items-center gap-2 bg-cream-white px-6 py-3 rounded-full shadow-card text-mist-gray">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>
                평균 소요 시간:{' '}
                <span className="font-medium text-warm-black">약 3-5분</span>
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
