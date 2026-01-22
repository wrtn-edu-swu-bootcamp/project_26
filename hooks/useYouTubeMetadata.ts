/**
 * YouTube 메타데이터 조회 훅
 */

'use client';

import { useMutation } from '@tanstack/react-query';
import type { VideoMetadata, YouTubeResponse, YouTubeBatchResponse } from '@/types';
import { useAnalysisStore, toast } from '@/store';
import { extractVideoId } from '@/lib/youtube';

/**
 * 단일 YouTube 영상 메타데이터 조회
 */
export function useYouTubeMetadata() {
  const { addVideo, hasVideo } = useAnalysisStore();

  return useMutation({
    mutationFn: async (url: string): Promise<VideoMetadata> => {
      const videoId = extractVideoId(url);
      if (!videoId) {
        throw new Error('유효하지 않은 YouTube URL입니다.');
      }

      // 중복 체크
      if (hasVideo(videoId)) {
        throw new Error('이미 추가된 영상입니다.');
      }

      const response = await fetch('/api/youtube', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ videoId }),
      });

      const data: YouTubeResponse = await response.json();

      if (!data.success) {
        throw new Error(data.error.message);
      }

      return data.data;
    },
    onSuccess: (video) => {
      addVideo(video);
      toast.success(`"${video.title}" 영상이 추가되었습니다.`);
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}

/**
 * 여러 YouTube 영상 메타데이터 일괄 조회
 */
export function useYouTubeBatchMetadata() {
  const { addVideos, hasVideo } = useAnalysisStore();

  return useMutation({
    mutationFn: async (urls: string[]): Promise<{
      success: VideoMetadata[];
      failed: Array<{ url: string; error: string }>;
    }> => {
      const results = {
        success: [] as VideoMetadata[],
        failed: [] as Array<{ url: string; error: string }>,
      };

      // URL에서 videoId 추출 및 필터링
      const validUrls: Array<{ url: string; videoId: string }> = [];
      
      for (const url of urls) {
        const videoId = extractVideoId(url);
        if (!videoId) {
          results.failed.push({ url, error: '유효하지 않은 URL' });
          continue;
        }
        if (hasVideo(videoId)) {
          results.failed.push({ url, error: '이미 추가된 영상' });
          continue;
        }
        validUrls.push({ url, videoId });
      }

      if (validUrls.length === 0) {
        return results;
      }

      // 일괄 조회 API 호출
      const response = await fetch('/api/youtube/batch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          videoIds: validUrls.map((v) => v.videoId) 
        }),
      });

      const data: YouTubeBatchResponse = await response.json();

      if (!data.success) {
        throw new Error(data.error.message);
      }

      results.success = data.data.videos;
      
      // 실패한 영상 추가
      for (const failed of data.data.failed) {
        const originalUrl = validUrls.find((v) => v.videoId === failed.videoId)?.url || failed.videoId;
        results.failed.push({ url: originalUrl, error: failed.error });
      }

      return results;
    },
    onSuccess: (result) => {
      if (result.success.length > 0) {
        addVideos(result.success);
        toast.success(`${result.success.length}개 영상이 추가되었습니다.`);
      }
      if (result.failed.length > 0) {
        toast.warning(`${result.failed.length}개 영상은 추가하지 못했습니다.`);
      }
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}

/**
 * URL 입력 핸들러 훅 (단일 + 일괄 통합)
 */
export function useVideoInput() {
  const singleMutation = useYouTubeMetadata();
  const batchMutation = useYouTubeBatchMetadata();

  const addFromUrl = async (url: string) => {
    return singleMutation.mutateAsync(url);
  };

  const addFromUrls = async (urls: string[]) => {
    // 단일 URL인 경우
    if (urls.length === 1) {
      const video = await singleMutation.mutateAsync(urls[0]);
      return { success: [video], failed: [] };
    }
    // 여러 URL인 경우
    return batchMutation.mutateAsync(urls);
  };

  return {
    addFromUrl,
    addFromUrls,
    isLoading: singleMutation.isPending || batchMutation.isPending,
    error: singleMutation.error || batchMutation.error,
  };
}
