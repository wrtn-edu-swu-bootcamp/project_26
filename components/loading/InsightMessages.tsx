/**
 * 인사이트 메시지 컴포넌트
 * 3초마다 랜덤 인사이트 문구를 페이드 인/아웃으로 전환
 */

'use client';

import { useState, useEffect } from 'react';

const INSIGHT_MESSAGES = [
  "YouTube 추천 알고리즘은 '보고 싶은 것'이 아니라 '볼 것'을 예측합니다",
  "균형잡힌 정보 소비는 비판적 사고력을 키웁니다",
  "한 분야 전문가가 되려면 깊이가, 창의적이려면 폭이 필요합니다",
  "필터 버블에서 벗어나는 첫걸음은 자각입니다",
  "다양한 관점을 접하는 것은 열린 마음을 유지하는 방법입니다",
  "정보의 질은 양보다 중요합니다",
  "평균적으로 사람들은 하루 2시간 이상 YouTube를 시청합니다",
  "의식적인 콘텐츠 선택이 무의식적인 추천보다 만족도가 높습니다",
];

interface InsightMessagesProps {
  interval?: number; // 메시지 전환 간격 (ms)
  randomize?: boolean; // 랜덤 표시 여부
}

export default function InsightMessages({ 
  interval = 3000, 
  randomize = true 
}: InsightMessagesProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      // 페이드 아웃
      setIsVisible(false);

      // 300ms 후 메시지 변경 및 페이드 인
      setTimeout(() => {
        if (randomize) {
          // 랜덤 인덱스 (현재와 다른 인덱스)
          let newIndex;
          do {
            newIndex = Math.floor(Math.random() * INSIGHT_MESSAGES.length);
          } while (newIndex === currentIndex && INSIGHT_MESSAGES.length > 1);
          setCurrentIndex(newIndex);
        } else {
          // 순차 표시
          setCurrentIndex((prev) => (prev + 1) % INSIGHT_MESSAGES.length);
        }
        setIsVisible(true);
      }, 300);
    }, interval);

    return () => clearInterval(timer);
  }, [currentIndex, interval, randomize]);

  return (
    <div className="w-full max-w-2xl mx-auto px-4">
      <div
        className={`
          transition-all duration-300 ease-out
          ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}
        `}
      >
        <div className="bg-cream-white/50 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 shadow-sm border border-soft-gray/30">
          <div className="flex items-start gap-2 sm:gap-3 md:gap-4">
            {/* 아이콘 */}
            <div className="flex-shrink-0 mt-0.5 sm:mt-1">
              <span className="text-xl sm:text-2xl md:text-3xl" role="img" aria-label="전구">
                💡
              </span>
            </div>

            {/* 메시지 */}
            <div className="flex-1">
              <p className="text-xs sm:text-sm md:text-base text-warm-black/80 leading-relaxed font-medium">
                <span className="text-forest-green font-semibold">잠깐만요!</span>
                <br />
                <span className="mt-1 sm:mt-2 block">
                  {INSIGHT_MESSAGES[currentIndex]}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
