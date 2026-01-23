/**
 * 배지 표시 컴포넌트
 * 6개 배지 그리드, 획득/미획득 표시, 툴팁
 */

import { useState } from 'react';
import type { Badge } from '@/types';
import { BADGE_INFO } from '@/types/analysis';
import { Tooltip } from '@/components/shared';

interface BadgeDisplayProps {
  earnedBadges: Badge[];
}

export function BadgeDisplay({ earnedBadges }: BadgeDisplayProps) {
  const allBadges: Badge[] = [
    'first-analysis',
    'balance-master',
    'diversity-master',
    'deep-researcher',
    'critical-thinker',
    'growth-mindset',
  ];

  return (
    <div className="space-y-5 sm:space-y-6">
      <div className="text-center">
        <h4 className="text-lg sm:text-xl font-bold text-forest-green mb-1 sm:mb-2">
          획득한 배지
        </h4>
        <p className="text-xs sm:text-sm text-deep-forest/60">
          {earnedBadges.length} / {allBadges.length} 달성
        </p>
      </div>

      {/* 배지 그리드 */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
        {allBadges.map((badgeId) => {
          const isEarned = earnedBadges.includes(badgeId);
          const badgeInfo = BADGE_INFO[badgeId];

          return (
            <BadgeCard
              key={badgeId}
              badge={badgeInfo}
              isEarned={isEarned}
            />
          );
        })}
      </div>

      {/* 진행률 바 */}
      <div className="space-y-1.5 sm:space-y-2">
        <div className="flex justify-between text-xs sm:text-sm text-deep-forest/60">
          <span>배지 수집 진행률</span>
          <span>{Math.round((earnedBadges.length / allBadges.length) * 100)}%</span>
        </div>
        <div className="h-1.5 sm:h-2 bg-deep-forest/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-forest-green to-leaf-green transition-all duration-1000 ease-out"
            style={{ width: `${(earnedBadges.length / allBadges.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}

interface BadgeCardProps {
  badge: typeof BADGE_INFO[Badge];
  isEarned: boolean;
}

function BadgeCard({ badge, isEarned }: BadgeCardProps) {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      <div
        className={`
          relative p-3 sm:p-4 rounded-xl border-2 transition-all duration-300
          ${
            isEarned
              ? 'bg-gradient-to-br from-leaf-green/20 to-forest-green/10 border-forest-green/30 shadow-md'
              : 'bg-deep-forest/5 border-deep-forest/10 grayscale opacity-50'
          }
        `}
      >
        {/* 잠금 아이콘 (미획득) */}
        {!isEarned && (
          <div className="absolute top-1.5 sm:top-2 right-1.5 sm:right-2 text-deep-forest/30 text-xs sm:text-sm">
            🔒
          </div>
        )}

        {/* 배지 이모지 */}
        <div className={`text-3xl sm:text-4xl text-center mb-1.5 sm:mb-2 ${isEarned ? 'animate-wiggle' : ''}`}>
          {badge.emoji}
        </div>

        {/* 배지 이름 */}
        <p className={`text-center font-medium text-xs sm:text-sm ${
          isEarned ? 'text-forest-green' : 'text-deep-forest/40'
        }`}>
          {badge.name}
        </p>
      </div>

      {/* 툴팁 */}
      {showTooltip && (
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 z-10 w-64">
          <div className="bg-deep-forest text-white text-xs rounded-lg p-3 shadow-lg">
            <p className="font-medium mb-1">{badge.name}</p>
            <p className="text-white/80 mb-2">{badge.description}</p>
            <p className="text-white/60 text-[10px]">
              📋 {badge.condition}
            </p>
            {/* 화살표 */}
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1">
              <div className="border-4 border-transparent border-t-deep-forest" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
