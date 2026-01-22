export function FeaturesSection() {
  const features = [
    {
      icon: '🎯',
      title: '게이미피케이션',
      description: '재미있게 분석 결과를 확인하세요',
      details: [
        '균형 점수 (0-100점)',
        '8가지 시청 성향 타입',
        '6개 배지 수집',
      ],
      color: 'from-sunset-orange/20 to-cream-yellow/20',
    },
    {
      icon: '📊',
      title: '시각화',
      description: '한눈에 보는 정보 소비 패턴',
      details: [
        '레이더 차트 (종합 균형)',
        '도넛 차트 (상세 비율)',
        '영양성분표 스타일',
      ],
      color: 'from-sky-blue/20 to-leaf-green/20',
    },
    {
      icon: '💡',
      title: '맞춤 추천',
      description: '새로운 영역 탐색을 도와드려요',
      details: [
        '부족한 영역 파악',
        '추천 검색 키워드',
        'YouTube 바로가기 링크',
      ],
      color: 'from-forest-green/20 to-leaf-green/20',
    },
  ];

  return (
    <section className="py-16 md:py-24">
      <div className="container-section">
        <h2 className="section-title">
          YT Balance의{' '}
          <span className="text-forest-green">핵심 기능</span>
        </h2>
        <p className="section-subtitle">
          단순 분석을 넘어 행동 변화를 이끌어내요
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br ${feature.color} rounded-2xl p-6 border border-soft-gray/50 transition-all hover:shadow-hover hover:-translate-y-1`}
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-warm-black mb-2">
                {feature.title}
              </h3>
              <p className="text-mist-gray mb-4">{feature.description}</p>
              <ul className="space-y-2">
                {feature.details.map((detail, detailIndex) => (
                  <li
                    key={detailIndex}
                    className="flex items-center gap-2 text-sm text-warm-black"
                  >
                    <span className="w-1.5 h-1.5 bg-forest-green rounded-full" />
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
