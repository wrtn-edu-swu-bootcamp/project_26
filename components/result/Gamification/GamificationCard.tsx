/**
 * 게이미피케이션 통합 카드
 * BalanceScore, ViewingType, BadgeDisplay를 통합
 */

import type { GamificationResult } from '@/types';
import { BalanceScore } from './BalanceScore';
import { ViewingType } from './ViewingType';
import { BadgeDisplay } from './BadgeDisplay';

interface GamificationCardProps {
  gamification: GamificationResult;
}

export function GamificationCard({ gamification }: GamificationCardProps) {
  const { balanceScore, rank, viewingType, badges } = gamification;

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* 균형 점수 섹션 */}
      <div className="bg-gradient-to-br from-forest-green/10 via-leaf-green/10 to-cream-white rounded-xl sm:rounded-2xl shadow-soft p-5 sm:p-6 md:p-8 border border-leaf-green/20">
        <BalanceScore score={balanceScore} rank={rank} />
      </div>

      {/* 시청 성향 & 배지 그리드 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
        {/* 시청 성향 타입 */}
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-soft p-5 sm:p-6 md:p-8 border border-leaf-green/20">
          <ViewingType viewingType={viewingType} />
        </div>

        {/* 배지 표시 */}
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-soft p-5 sm:p-6 md:p-8 border border-leaf-green/20">
          <BadgeDisplay earnedBadges={badges} />
        </div>
      </div>
    </div>
  );
}
