/**
 * 인사이트 카드 컴포넌트
 * 주제/관점/유형/종합 인사이트 표시
 */

'use client';

import { useState, useEffect } from 'react';
import type { Insights } from '@/types';
import { Accordion } from '@/components/shared';

interface InsightCardProps {
  insights: Insights;
}

export function InsightCard({ insights }: InsightCardProps) {
  const [isMobile, setIsMobile] = useState(false);

  // 화면 크기에 따라 모바일 여부 판단
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  const insightItems = [
    {
      id: 'topic',
      icon: '📊',
      title: '주제 분석',
      content: insights.topic,
      color: 'border-l-forest-green',
    },
    {
      id: 'perspective',
      icon: '👁️',
      title: '관점 분석',
      content: insights.perspective,
      color: 'border-l-leaf-green',
    },
    {
      id: 'type',
      icon: '🎬',
      title: '유형 분석',
      content: insights.type,
      color: 'border-l-sky-blue',
    },
    {
      id: 'overall',
      icon: '✨',
      title: '종합 평가',
      content: insights.overall,
      color: 'border-l-sunset-orange',
    },
  ];

  // Accordion 컴포넌트에 맞는 데이터 형식으로 변환
  const accordionItems = insightItems.map((item) => ({
    id: item.id,
    title: (
      <div className="flex items-center gap-3">
        <span className="text-2xl">{item.icon}</span>
        <span className="font-bold text-forest-green">{item.title}</span>
      </div>
    ),
    content: (
      <div className={`border-l-4 ${item.color} pl-4 py-2`}>
        <p className="text-deep-forest/80 leading-relaxed">
          {item.content}
        </p>
      </div>
    ),
  }));

  return (
    <div className="bg-white rounded-xl sm:rounded-2xl shadow-soft p-5 sm:p-6 md:p-8 border border-leaf-green/20">
      <div className="space-y-5 sm:space-y-6">
        {/* 제목 */}
        <div className="text-center">
          <h3 className="text-xl sm:text-2xl font-bold text-forest-green mb-2">
            맞춤 인사이트
          </h3>
          <p className="text-xs sm:text-sm text-deep-forest/60">
            당신의 시청 패턴을 분석한 결과예요
          </p>
        </div>

        {/* 인사이트 목록 */}
        <Accordion
          items={accordionItems}
          defaultOpen={isMobile ? ['topic'] : ['topic', 'perspective', 'type', 'overall']}
          allowMultiple={true}
        />

        {/* 하단 메시지 */}
        <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-leaf-green/10 rounded-lg sm:rounded-xl text-center">
          <p className="text-xs sm:text-sm text-forest-green font-medium">
            💡 이 인사이트를 바탕으로 더 균형잡힌 시청 습관을 만들어보세요!
          </p>
        </div>
      </div>
    </div>
  );
}
