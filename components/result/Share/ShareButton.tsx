/**
 * 공유 버튼 컴포넌트
 * 고정 위치 버튼
 */

import { Button } from '@/components/shared';

interface ShareButtonProps {
  onClick: () => void;
}

export function ShareButton({ onClick }: ShareButtonProps) {
  return (
    <div 
      className="fixed right-4 sm:right-8 z-40 animate-fade-in"
      style={{
        bottom: 'max(2rem, calc(2rem + env(safe-area-inset-bottom)))'
      }}
    >
      <Button
        variant="primary"
        size="lg"
        onClick={onClick}
        className="shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center gap-2"
      >
        <span className="text-xl">📤</span>
        <span className="hidden sm:inline">공유하기</span>
        <span className="sm:hidden">공유</span>
      </Button>
    </div>
  );
}
