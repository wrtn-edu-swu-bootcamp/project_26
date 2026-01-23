/**
 * 로딩 애니메이션 컴포넌트
 * 지브리 감성의 회전하는 나뭇잎 아이콘
 */

'use client';

interface LoadingAnimationProps {
  size?: 'sm' | 'md' | 'lg';
}

export default function LoadingAnimation({ size = 'lg' }: LoadingAnimationProps) {
  const sizeClasses = {
    sm: 'w-12 h-12 sm:w-16 sm:h-16',
    md: 'w-16 h-16 sm:w-20 sm:h-20',
    lg: 'w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32',
  };

  return (
    <div className="flex items-center justify-center">
      <div className={`${sizeClasses[size]} relative`}>
        {/* 회전하는 나뭇잎 아이콘 */}
        <div className="absolute inset-0 animate-spin-slow">
          <svg
            viewBox="0 0 120 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
          >
            {/* 나뭇잎 1 */}
            <path
              d="M60 20 C80 20, 90 35, 90 50 C90 65, 80 75, 60 75 C60 75, 60 50, 60 20"
              fill="#6BA96C"
              opacity="0.9"
            />
            {/* 나뭇잎 2 */}
            <path
              d="M60 20 C40 20, 30 35, 30 50 C30 65, 40 75, 60 75 C60 75, 60 50, 60 20"
              fill="#A8D5A7"
              opacity="0.8"
            />
            {/* 나뭇잎 3 */}
            <path
              d="M60 45 C75 45, 85 55, 85 70 C85 85, 75 95, 60 95 C60 95, 60 70, 60 45"
              fill="#4A7C4E"
              opacity="0.7"
            />
            {/* 중심 원 */}
            <circle cx="60" cy="60" r="8" fill="#6BA96C" />
          </svg>
        </div>

        {/* 크기 변화 애니메이션을 위한 추가 레이어 */}
        <div className="absolute inset-0 animate-pulse-subtle opacity-30">
          <svg
            viewBox="0 0 120 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
          >
            <circle cx="60" cy="60" r="40" fill="#A8D5A7" opacity="0.2" />
          </svg>
        </div>
      </div>
    </div>
  );
}
