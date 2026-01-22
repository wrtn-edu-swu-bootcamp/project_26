/**
 * 분석 관련 상태 관리 (Zustand)
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { VideoMetadata, AnalysisResult } from '@/types';

interface AnalysisState {
  // 상태
  videos: VideoMetadata[];
  analysisResult: AnalysisResult | null;
  isAnalyzing: boolean;
  error: string | null;
  
  // 액션
  addVideo: (video: VideoMetadata) => void;
  addVideos: (videos: VideoMetadata[]) => void;
  removeVideo: (videoId: string) => void;
  clearVideos: () => void;
  setAnalysisResult: (result: AnalysisResult) => void;
  setIsAnalyzing: (isAnalyzing: boolean) => void;
  setError: (error: string | null) => void;
  resetStore: () => void;
  
  // 유틸리티
  hasVideo: (videoId: string) => boolean;
  getVideoCount: () => number;
  canStartAnalysis: () => boolean;
}

const INITIAL_STATE = {
  videos: [],
  analysisResult: null,
  isAnalyzing: false,
  error: null,
};

export const useAnalysisStore = create<AnalysisState>()(
  persist(
    (set, get) => ({
      ...INITIAL_STATE,

      // 단일 영상 추가
      addVideo: (video: VideoMetadata) => {
        const state = get();
        // 중복 체크
        if (state.videos.some((v) => v.videoId === video.videoId)) {
          return;
        }
        // 최대 30개 제한
        if (state.videos.length >= 30) {
          set({ error: '최대 30개까지만 추가할 수 있습니다.' });
          return;
        }
        set({ 
          videos: [...state.videos, video],
          error: null,
        });
      },

      // 여러 영상 일괄 추가
      addVideos: (videos: VideoMetadata[]) => {
        const state = get();
        const existingIds = new Set(state.videos.map((v) => v.videoId));
        const newVideos = videos.filter((v) => !existingIds.has(v.videoId));
        
        // 최대 30개 제한
        const availableSlots = 30 - state.videos.length;
        const videosToAdd = newVideos.slice(0, availableSlots);
        
        if (videosToAdd.length < newVideos.length) {
          set({ error: `${newVideos.length - videosToAdd.length}개 영상이 제한으로 추가되지 않았습니다.` });
        } else {
          set({ error: null });
        }
        
        set({ videos: [...state.videos, ...videosToAdd] });
      },

      // 영상 제거
      removeVideo: (videoId: string) => {
        set((state) => ({
          videos: state.videos.filter((v) => v.videoId !== videoId),
          error: null,
        }));
      },

      // 모든 영상 제거
      clearVideos: () => {
        set({ videos: [], error: null });
      },

      // 분석 결과 설정
      setAnalysisResult: (result: AnalysisResult) => {
        set({ 
          analysisResult: result,
          isAnalyzing: false,
          error: null,
        });
      },

      // 분석 중 상태 설정
      setIsAnalyzing: (isAnalyzing: boolean) => {
        set({ isAnalyzing });
      },

      // 에러 설정
      setError: (error: string | null) => {
        set({ error });
      },

      // 스토어 초기화
      resetStore: () => {
        set(INITIAL_STATE);
      },

      // 영상 존재 여부 확인
      hasVideo: (videoId: string) => {
        return get().videos.some((v) => v.videoId === videoId);
      },

      // 영상 개수
      getVideoCount: () => {
        return get().videos.length;
      },

      // 분석 시작 가능 여부 (최소 10개)
      canStartAnalysis: () => {
        return get().videos.length >= 10;
      },
    }),
    {
      name: 'yt-balance-analysis',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        videos: state.videos,
        // analysisResult는 persist하지 않음 (재분석 유도)
      }),
    }
  )
);

// 선택자 훅
export const useVideos = () => useAnalysisStore((state) => state.videos);
export const useAnalysisResult = () => useAnalysisStore((state) => state.analysisResult);
export const useIsAnalyzing = () => useAnalysisStore((state) => state.isAnalyzing);
export const useAnalysisError = () => useAnalysisStore((state) => state.error);
