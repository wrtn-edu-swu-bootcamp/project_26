/**
 * 균형 점수 표시 컴포넌트
 * 0-100 점수, 별점, 상위 N% 표시
 */

import { calculateStars } from '@/lib/calculations';

interface BalanceScoreProps {
  score: number;
  rank: string;
}

export function BalanceScore({ score, rank }: BalanceScoreProps) {
  const stars = calculateStars(score);
  
  // 점수에 따른 색상 결정
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-forest-green';
    if (score >= 60) return 'text-leaf-green';
    if (score >= 40) return 'text-sunset-orange';
    return 'text-deep-forest/50';
  };

  // 점수에 따른 메시지
  const getScoreMessage = (score: number) => {
    if (score >= 90) return '완벽한 균형이에요! 🌟';
    if (score >= 80) return '훌륭한 균형감이에요! ✨';
    if (score >= 70) return '좋은 균형이에요! 👍';
    if (score >= 60) return '균형을 잘 유지하고 있어요!';
    if (score >= 50) return '조금 더 균형을 맞춰보세요!';
    if (score >= 40) return '균형을 개선해볼까요?';
    return '더 다양한 콘텐츠를 시청해보세요!';
  };

  return (
    <div className="text-center space-y-3 sm:space-y-4">
      <div className="space-y-1 sm:space-y-2">
        <p className="text-xs sm:text-sm font-medium text-deep-forest/60 uppercase tracking-wide">
          Balance Score
        </p>
        <div className={`text-5xl sm:text-6xl md:text-7xl font-bold ${getScoreColor(score)} transition-all duration-500`}>
          {score}
        </div>
        <p className="text-xs sm:text-sm text-deep-forest/50">/ 100</p>
      </div>

      {/* 별점 표시 */}
      <div className="flex items-center justify-center gap-0.5 sm:gap-1 text-2xl sm:text-3xl">
        {Array.from({ length: 5 }).map((_, index) => (
          <span
            key={index}
            className={index < stars ? 'text-sunset-orange' : 'text-deep-forest/20'}
          >
            {index < stars ? '★' : '☆'}
          </span>
        ))}
      </div>

      {/* 상위 퍼센트 */}
      <div className="inline-block bg-leaf-green/20 text-forest-green px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium">
        {rank}
      </div>

      {/* 점수 메시지 */}
      <p className="text-sm sm:text-base text-deep-forest/70 font-medium px-4">
        {getScoreMessage(score)}
      </p>

      {/* 원형 프로그레스 바 (선택) */}
      <div className="relative w-24 h-24 sm:w-32 sm:h-32 mx-auto mt-4 sm:mt-6">
        <svg className="transform -rotate-90 w-full h-full">
          {/* 배경 원 */}
          <circle
            cx="50%"
            cy="50%"
            r="44"
            stroke="currentColor"
            strokeWidth="6"
            fill="transparent"
            className="text-deep-forest/10 sm:r-[56] sm:strokeWidth-[8]"
          />
          {/* 진행 원 */}
          <circle
            cx="50%"
            cy="50%"
            r="44"
            stroke="currentColor"
            strokeWidth="6"
            fill="transparent"
            strokeDasharray={`${(score / 100) * 276} 276`}
            className="text-forest-green transition-all duration-1000 ease-out sm:r-[56] sm:strokeWidth-[8] sm:strokeDasharray-[${(score / 100) * 352}_352]"
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg sm:text-2xl font-bold text-forest-green">{score}%</span>
        </div>
      </div>
    </div>
  );
}
