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
    <section className="py-16 md:py-24">
      <div className="container-section">
        <h2 className="section-title">
          YT Balance는
          <br className="sm:hidden" />
          <span className="text-forest-green"> 3가지 축</span>으로 분석합니다
        </h2>
        <p className="section-subtitle">
          단순한 카테고리 분류를 넘어, 다각도로 시청 패턴을 분석해요
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {axes.map((axis, index) => (
            <div
              key={index}
              className={`rounded-2xl p-6 border-2 ${axis.color} transition-transform hover:scale-105`}
            >
              <div
                className={`w-16 h-16 ${axis.iconBg} rounded-2xl flex items-center justify-center text-3xl mb-4 mx-auto`}
              >
                {axis.icon}
              </div>
              <h3 className="text-xl font-bold text-warm-black text-center mb-2">
                {axis.title}
              </h3>
              <p className="text-mist-gray text-center text-sm">
                {axis.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
