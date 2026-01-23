/**
 * 영상 개수 진행률 표시 컴포넌트
 */

import { cn } from '@/lib/utils';

interface ProgressIndicatorProps {
  current: number;
  min?: number;
  max?: number;
  className?: string;
}

export function ProgressIndicator({
  current,
  min = 10,
  max = 30,
  className,
}: ProgressIndicatorProps) {
  const percentage = Math.min(100, (current / max) * 100);
  
  // 상태 결정
  const status = current >= max ? 'complete' : current >= min ? 'ready' : 'incomplete';
  
  const statusConfig = {
    incomplete: {
      color: 'bg-sunset-orange',
      message: `최소 ${min}개의 영상이 필요합니다`,
      textColor: 'text-sunset-orange',
    },
    ready: {
      color: 'bg-cream-yellow',
      message: `${max}개 입력을 권장합니다`,
      textColor: 'text-warm-black',
    },
    complete: {
      color: 'bg-forest-green',
      message: '준비 완료! 분석을 시작하세요',
      textColor: 'text-forest-green',
    },
  };

  const config = statusConfig[status];

  return (
    <div className={cn('w-full', className)}>
      {/* 상단 레이블 */}
      <div className="flex items-center justify-between mb-1.5 sm:mb-2">
        <span className="text-xs sm:text-sm text-mist-gray">진행률</span>
        <span className={cn('text-xs sm:text-sm font-medium', config.textColor)}>
          {current}/{max}개
        </span>
      </div>

      {/* 프로그레스 바 */}
      <div 
        className="relative w-full h-2.5 sm:h-3 bg-soft-gray rounded-full overflow-hidden"
        role="progressbar"
        aria-valuenow={current}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={`영상 입력 진행률: ${current}개 중 ${max}개`}
      >
        {/* 최소 라인 표시 */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-mist-gray/50 z-10"
          style={{ left: `${(min / max) * 100}%` }}
        />
        
        {/* 진행 바 */}
        <div
          className={cn(
            'h-full rounded-full transition-all duration-500 ease-out',
            config.color
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>

      {/* 하단 메시지 */}
      <div className="flex items-center justify-between mt-1.5 sm:mt-2 gap-2">
        <span className="text-[10px] sm:text-xs text-mist-gray">
          최소 {min}개
        </span>
        <span className={cn('text-[10px] sm:text-xs text-center flex-1', config.textColor)}>
          {config.message}
        </span>
        <span className="text-[10px] sm:text-xs text-mist-gray">
          권장 {max}개
        </span>
      </div>
    </div>
  );
}
