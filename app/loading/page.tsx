/**
 * 로딩 페이지
 * Gemini API 분석 중 표시되는 로딩 화면
 */

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAnalysis } from '@/hooks';
import { Button, ProgressBar } from '@/components/shared';
import LoadingAnimation from '@/components/loading/LoadingAnimation';
import InsightMessages from '@/components/loading/InsightMessages';

// 상태 메시지 매핑 (진행률에 따라)
const STATUS_MESSAGES: Record<number, string> = {
  0: '영상 정보를 수집하고 있어요...',
  20: '주제별로 분류하고 있어요...',
  40: '관점을 분석하고 있어요...',
  60: '영상 유형을 파악하고 있어요...',
  80: '균형 점수를 계산하고 있어요...',
  95: '분석 완료! 결과를 준비하고 있어요...',
};

// 진행률에 따른 상태 메시지 가져오기
function getStatusMessage(progress: number): string {
  const thresholds = Object.keys(STATUS_MESSAGES)
    .map(Number)
    .sort((a, b) => b - a);
  
  for (const threshold of thresholds) {
    if (progress >= threshold) {
      return STATUS_MESSAGES[threshold];
    }
  }
  
  return STATUS_MESSAGES[0];
}

export default function LoadingPage() {
  const router = useRouter();
  const { mutate: analyzeVideos, isPending, isError, error, reset } = useAnalysis();
  
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState(STATUS_MESSAGES[0]);
  const [hasStarted, setHasStarted] = useState(false);
  const [timeoutError, setTimeoutError] = useState(false);

  // 분석 시작
  useEffect(() => {
    if (!hasStarted) {
      setHasStarted(true);
      analyzeVideos();
    }
  }, [hasStarted, analyzeVideos]);

  // 진행률 시뮬레이션 (0% → 95%까지)
  useEffect(() => {
    if (!isPending || isError) return;

    const startTime = Date.now();
    const duration = 8000; // 8초 동안 95%까지

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const simulatedProgress = Math.min(95, (elapsed / duration) * 95);
      
      setProgress(Math.floor(simulatedProgress));
      setStatusMessage(getStatusMessage(simulatedProgress));

      if (simulatedProgress >= 95) {
        clearInterval(interval);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [isPending, isError]);

  // 타임아웃 처리 (30초)
  useEffect(() => {
    if (!isPending) return;

    const timeout = setTimeout(() => {
      setTimeoutError(true);
    }, 30000);

    return () => clearTimeout(timeout);
  }, [isPending]);

  // API 완료 시 진행률 100%로
  useEffect(() => {
    if (!isPending && !isError && hasStarted) {
      setProgress(100);
      setStatusMessage(STATUS_MESSAGES[95]);
    }
  }, [isPending, isError, hasStarted]);

  // 재시도
  const handleRetry = () => {
    reset();
    setProgress(0);
    setStatusMessage(STATUS_MESSAGES[0]);
    setTimeoutError(false);
    setHasStarted(false);
  };

  // 처음으로
  const handleGoHome = () => {
    router.push('/');
  };

  // 입력 페이지로
  const handleGoInput = () => {
    router.push('/input');
  };

  // 에러 UI
  if (isError || timeoutError) {
    return (
      <div className="min-h-screen bg-cream-white flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="mb-6 sm:mb-8">
            <span className="text-5xl sm:text-6xl" role="img" aria-label="에러">
              ❌
            </span>
          </div>

          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-warm-black mb-3 sm:mb-4">
            {timeoutError ? '요청 시간이 초과되었습니다' : '일시적인 오류가 발생했습니다'}
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-warm-black/70 mb-6 sm:mb-8">
            {timeoutError 
              ? '분석에 예상보다 오랜 시간이 걸리고 있습니다. 잠시 후 다시 시도해주세요.'
              : error?.message || '잠시 후 다시 시도해주세요.'}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              variant="primary"
              onClick={handleRetry}
              className="w-full sm:w-auto"
            >
              다시 시도
            </Button>
            <Button
              variant="secondary"
              onClick={handleGoInput}
              className="w-full sm:w-auto"
            >
              입력 페이지로
            </Button>
            <Button
              variant="ghost"
              onClick={handleGoHome}
              className="w-full sm:w-auto"
            >
              처음으로
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // 로딩 UI
  return (
    <div className="min-h-screen bg-cream-white flex flex-col items-center justify-center px-4 py-8">
      <div className="max-w-2xl w-full space-y-6 sm:space-y-8 md:space-y-12">
        {/* 로딩 애니메이션 */}
        <div className="flex justify-center">
          <LoadingAnimation size="lg" />
        </div>

        {/* 메인 타이틀 */}
        <div className="text-center space-y-2 sm:space-y-3">
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-warm-black px-4">
            당신의 정보 영양소를
            <br />
            분석하고 있습니다
          </h1>
        </div>

        {/* 상태 메시지 */}
        <div className="text-center px-4">
          <p className="text-base sm:text-lg md:text-xl text-forest-green font-medium animate-fade-in-out">
            <span role="img" aria-label="로딩" className="mr-2">
              ⏳
            </span>
            {statusMessage}
          </p>
        </div>

        {/* 프로그레스 바 */}
        <div className="space-y-2 sm:space-y-3 px-4">
          <ProgressBar value={progress} />
          <div className="flex justify-between items-center text-xs sm:text-sm text-warm-black/60">
            <span>{progress}%</span>
            <span className="text-right">
              <span className="hidden sm:inline">예상 완료 시간: </span>
              <span className="sm:hidden">남은 시간: </span>
              {Math.max(0, Math.ceil((100 - progress) / 12))}초
            </span>
          </div>
        </div>

        {/* 인사이트 메시지 */}
        <div className="pt-4 sm:pt-8 px-4">
          <InsightMessages interval={4000} randomize={true} />
        </div>

        {/* 보조 안내 */}
        <div className="text-center px-4">
          <p className="text-xs sm:text-sm text-warm-black/50">
            분석에는 보통 5-10초가 소요됩니다
            <br />
            잠시만 기다려주세요 ☕
          </p>
        </div>
      </div>

      {/* 접근성: 스크린 리더용 라이브 영역 */}
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {statusMessage} - {progress}% 완료
      </div>
    </div>
  );
}
