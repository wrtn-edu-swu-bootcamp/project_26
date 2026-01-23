/**
 * 시청 성향 타입 표시 컴포넌트
 * 8가지 타입 중 1개 표시
 */

import type { ViewingType as ViewingTypeEnum } from '@/types';
import { VIEWING_TYPE_INFO } from '@/types/analysis';

interface ViewingTypeProps {
  viewingType: ViewingTypeEnum;
}

export function ViewingType({ viewingType }: ViewingTypeProps) {
  const typeInfo = VIEWING_TYPE_INFO[viewingType];

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* 타입 헤더 */}
      <div className="text-center space-y-2 sm:space-y-3">
        <div className="text-5xl sm:text-6xl animate-wiggle">{typeInfo.emoji}</div>
        <h4 className="text-xl sm:text-2xl font-bold text-forest-green">
          {typeInfo.name}
        </h4>
        <p className="text-base sm:text-lg text-deep-forest/70 px-4">
          {typeInfo.description}
        </p>
      </div>

      {/* 특성 목록 */}
      <div className="bg-leaf-green/10 rounded-xl p-4 sm:p-6 space-y-2 sm:space-y-3">
        <p className="text-xs sm:text-sm font-medium text-forest-green uppercase tracking-wide mb-3 sm:mb-4">
          당신의 특성
        </p>
        <ul className="space-y-2 sm:space-y-3">
          {typeInfo.characteristics.map((characteristic, index) => (
            <li
              key={index}
              className="flex items-start gap-2 sm:gap-3 text-sm sm:text-base text-deep-forest/80"
            >
              <span className="text-forest-green mt-0.5 sm:mt-1 flex-shrink-0">✓</span>
              <span>{characteristic}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* 타입별 조언 */}
      <div className="bg-cream-white/50 rounded-xl p-4 sm:p-6 border border-leaf-green/20">
        <p className="text-xs sm:text-sm font-medium text-forest-green mb-2">
          💡 한마디 조언
        </p>
        <p className="text-sm sm:text-base text-deep-forest/70 leading-relaxed">
          {getAdviceForType(viewingType)}
        </p>
      </div>
    </div>
  );
}

// 타입별 맞춤 조언
function getAdviceForType(type: ViewingTypeEnum): string {
  const advice: Record<ViewingTypeEnum, string> = {
    'balanced-explorer': '다양한 분야를 골고루 탐험하는 당신! 이 균형을 계속 유지하면서 새로운 영역도 개척해보세요.',
    'knowledge-seeker': '지식을 향한 열정이 대단해요! 가끔은 가벼운 콘텐츠로 휴식을 취하는 것도 좋답니다.',
    'stimulus-addict': '자극적인 콘텐츠도 좋지만, 깊이 있는 롱폼 콘텐츠에도 도전해보세요. 새로운 재미를 발견할 수 있어요!',
    'motivation-collector': '성장하려는 열정이 멋져요! 다만 너무 자기계발에만 집중하면 지칠 수 있으니, 휴식도 중요해요.',
    'critical-analyst': '비판적 사고는 중요해요! 하지만 가끔은 긍정적인 관점의 콘텐츠로 마음을 충전해보세요.',
    'healing-seeker': '힐링도 중요하지만, 가끔은 새로운 지식을 얻는 콘텐츠에도 도전해보세요!',
    'info-collector': '정보 수집 능력이 뛰어나네요! 다양한 관점의 콘텐츠를 접하면 더 풍부한 시각을 가질 수 있어요.',
    'balance-seeker': '이미 균형잡힌 시청 습관을 가지고 있어요! 이 좋은 습관을 계속 유지해보세요.',
  };

  return advice[type];
}
