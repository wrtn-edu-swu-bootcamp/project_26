/**
 * 분석 실행 훅
 */

'use client';

import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import type { AnalysisResult, AnalyzeResponse } from '@/types';
import { useAnalysisStore, toast } from '@/store';

/**
 * 영상 분석 실행 훅
 */
export function useAnalysis() {
  const router = useRouter();
  const { 
    videos, 
    setAnalysisResult, 
    setIsAnalyzing, 
    setError,
    canStartAnalysis,
  } = useAnalysisStore();

  return useMutation({
    mutationFn: async (): Promise<AnalysisResult> => {
      if (!canStartAnalysis()) {
        throw new Error('최소 10개의 영상이 필요합니다.');
      }

      setIsAnalyzing(true);
      setError(null);

      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ videos }),
      });

      const data: AnalyzeResponse = await response.json();

      if (!data.success) {
        throw new Error(data.error.message);
      }

      return data.data;
    },
    onSuccess: (result) => {
      setAnalysisResult(result);
      toast.success('분석이 완료되었습니다!');
      router.push('/result');
    },
    onError: (error: Error) => {
      setIsAnalyzing(false);
      setError(error.message);
      toast.error(error.message);
    },
  });
}

/**
 * 분석 상태 확인 훅
 */
export function useAnalysisStatus() {
  const { 
    videos, 
    analysisResult, 
    isAnalyzing, 
    error,
    canStartAnalysis,
    getVideoCount,
  } = useAnalysisStore();

  return {
    videoCount: getVideoCount(),
    hasEnoughVideos: canStartAnalysis(),
    isAnalyzing,
    hasResult: !!analysisResult,
    error,
    minVideos: 10,
    maxVideos: 30,
    progress: Math.min(100, Math.round((videos.length / 30) * 100)),
  };
}

/**
 * 분석 결과 접근 훅
 */
export function useAnalysisResultData() {
  const { analysisResult } = useAnalysisStore();
  const router = useRouter();

  // 결과가 없으면 입력 페이지로 리다이렉트
  const ensureResult = () => {
    if (!analysisResult) {
      router.replace('/input');
      return null;
    }
    return analysisResult;
  };

  return {
    result: analysisResult,
    ensureResult,
    hasResult: !!analysisResult,
  };
}

/**
 * 재분석 훅
 */
export function useReanalyze() {
  const { resetStore } = useAnalysisStore();
  const router = useRouter();

  const startNewAnalysis = () => {
    resetStore();
    router.push('/input');
  };

  return { startNewAnalysis };
}
