export function SolutionSection() {
  const axes = [
    {
      icon: '📊',
      title: '주제별',
      description: '엔터테인먼트 / 지식·정보 / 자기계발',
      color: 'bg-sunset-orange/10 border-sunset-orange/30',
      iconBg: 'bg-sunset-orange/20',
    },
    {
      icon: '👁️',
      title: '관점별',
      description: '긍정적 / 비판적 / 중립적',
      color: 'bg-sky-blue/10 border-sky-blue/30',
      iconBg: 'bg-sky-blue/20',
    },
    {
      icon: '⏱️',
      title: '유형별',
      description: '숏폼 (자극적) / 롱폼 (심층적)',
      color: 'bg-forest-green/10 border-forest-green/30',
      iconBg: 'bg-forest-green/20',
    },
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24">
      <div className="container-section">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-warm-black text-center mb-4">
          YT Balance는
          <br className="sm:hidden" />
          <span className="text-forest-green"> 3가지 축</span>으로 분석합니다
        </h2>
        <p className="text-base sm:text-lg text-mist-gray text-center mb-8 sm:mb-12">
          단순한 카테고리 분류를 넘어, 다각도로 시청 패턴을 분석해요
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto">
          {axes.map((axis, index) => (
            <div
              key={index}
              className={`rounded-xl sm:rounded-2xl p-5 sm:p-6 border-2 ${axis.color} transition-transform hover:scale-105`}
            >
              <div
                className={`w-14 h-14 sm:w-16 sm:h-16 ${axis.iconBg} rounded-xl sm:rounded-2xl flex items-center justify-center text-2xl sm:text-3xl mb-3 sm:mb-4 mx-auto`}
              >
                {axis.icon}
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-warm-black text-center mb-1 sm:mb-2">
                {axis.title}
              </h3>
              <p className="text-mist-gray text-center text-xs sm:text-sm">
                {axis.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
