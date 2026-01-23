/**
 * API 요청/응답 타입 정의
 */

import type { VideoMetadata } from './video';
import type { AnalysisResult } from './analysis';

// 에러 코드
export type ErrorCode = 
  | 'VALIDATION_ERROR'      // 400: 입력 검증 실패
  | 'VIDEO_NOT_FOUND'       // 404: 영상을 찾을 수 없음
  | 'RATE_LIMIT_EXCEEDED'   // 429: Rate limit 초과
  | 'API_QUOTA_EXCEEDED'    // 429: API 할당량 초과
  | 'GEMINI_API_ERROR'      // 503: Gemini API 오류
  | 'YOUTUBE_API_ERROR'     // 503: YouTube API 오류
  | 'INTERNAL_ERROR';       // 500: 내부 서버 오류

// API 에러 응답
export interface APIError {
  success: false;
  error: {
    code: ErrorCode;
    message: string;
    details?: unknown;
  };
}

// API 성공 응답 (제네릭)
export interface APISuccess<T> {
  success: true;
  data: T;
}

// API 응답 타입
export type APIResponse<T> = APISuccess<T> | APIError;

// YouTube API 요청
export interface YouTubeRequest {
  videoId: string;
}

// YouTube API 응답
export type YouTubeResponse = APIResponse<VideoMetadata>;

// YouTube 일괄 요청
export interface YouTubeBatchRequest {
  videoIds: string[];
}

// YouTube 일괄 응답
export interface YouTubeBatchSuccessData {
  videos: VideoMetadata[];
  failed: Array<{
    videoId: string;
    error: string;
  }>;
}

export type YouTubeBatchResponse = APIResponse<YouTubeBatchSuccessData>;

// 분석 요청
export interface AnalyzeRequest {
  videos: VideoMetadata[];
}

// 분석 응답
export type AnalyzeResponse = APIResponse<AnalysisResult>;

// Rate Limit 정보
export interface RateLimitInfo {
  remaining: number;
  limit: number;
  resetAt: string;
}

// API 헬스 체크 응답
export interface HealthCheckResponse {
  status: 'ok' | 'degraded' | 'down';
  timestamp: string;
  services: {
    youtube: boolean;
    gemini: boolean;
  };
}
