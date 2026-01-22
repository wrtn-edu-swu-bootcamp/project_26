/**
 * Zod 스키마 및 입력 검증 유틸리티
 */

import { z } from 'zod';

/**
 * YouTube 비디오 ID 스키마
 */
export const VideoIdSchema = z.string()
  .length(11, 'Video ID must be exactly 11 characters')
  .regex(/^[a-zA-Z0-9_-]+$/, 'Invalid video ID format');

/**
 * YouTube URL 요청 스키마
 */
export const YouTubeRequestSchema = z.object({
  videoId: VideoIdSchema,
});

/**
 * YouTube 일괄 요청 스키마
 */
export const YouTubeBatchRequestSchema = z.object({
  videoIds: z.array(VideoIdSchema)
    .min(1, 'At least 1 video ID is required')
    .max(50, 'Maximum 50 video IDs allowed'),
});

/**
 * 비디오 메타데이터 스키마
 */
export const VideoMetadataSchema = z.object({
  videoId: VideoIdSchema,
  title: z.string().min(1).max(500),
  description: z.string().max(5000).default(''),
  channelTitle: z.string().min(1).max(200),
  thumbnailUrl: z.string().url(),
  duration: z.string(), // ISO 8601 format
  categoryId: z.number().int().min(0),
  tags: z.array(z.string()).default([]),
  publishedAt: z.string(),
});

/**
 * 3축 분류 스키마
 */
export const TopicSchema = z.enum([
  'entertainment',
  'knowledge',
  'selfDevelopment',
  'news',
  'lifestyle',
  'music',
  'gaming',
  'sports',
]);

export const PerspectiveSchema = z.enum([
  'positive',
  'critical',
  'neutral',
  'educational',
  'motivational',
  'analytical',
]);

export const ContentTypeSchema = z.enum([
  'shortForm',
  'longForm',
  'vlog',
  'tutorial',
  'review',
]);

/**
 * 비디오 분석 결과 스키마
 */
export const VideoAnalysisSchema = z.object({
  videoId: VideoIdSchema,
  topic: TopicSchema,
  perspective: PerspectiveSchema,
  type: ContentTypeSchema,
  confidence: z.number().min(0).max(1),
});

/**
 * 분석 요청 스키마
 */
export const AnalyzeRequestSchema = z.object({
  videos: z.array(VideoMetadataSchema)
    .min(10, 'At least 10 videos are required')
    .max(30, 'Maximum 30 videos allowed'),
});

/**
 * Gemini 응답 스키마 (단일 영상)
 */
export const GeminiVideoResponseSchema = z.object({
  videoId: z.string(),
  topic: TopicSchema,
  perspective: PerspectiveSchema,
  type: ContentTypeSchema,
  confidence: z.number().min(0).max(1).default(0.8),
});

/**
 * Gemini 응답 스키마 (전체)
 */
export const GeminiAnalysisResponseSchema = z.object({
  videos: z.array(GeminiVideoResponseSchema),
});

/**
 * 시청 성향 타입 스키마
 */
export const ViewingTypeSchema = z.enum([
  'balanced-explorer',
  'knowledge-seeker',
  'stimulus-addict',
  'motivation-collector',
  'critical-analyst',
  'healing-seeker',
  'info-collector',
  'balance-seeker',
]);

/**
 * 배지 스키마
 */
export const BadgeSchema = z.enum([
  'first-analysis',
  'balance-master',
  'diversity-master',
  'deep-researcher',
  'critical-thinker',
  'growth-mindset',
]);

/**
 * 입력 검증 에러를 사용자 친화적 메시지로 변환
 */
export function formatZodError(error: z.ZodError): string {
  const errors = error.errors.map((err) => {
    const path = err.path.join('.');
    return path ? `${path}: ${err.message}` : err.message;
  });
  return errors.join(', ');
}

/**
 * 안전한 JSON 파싱
 */
export function safeJsonParse<T>(
  json: string, 
  schema: z.ZodSchema<T>
): { success: true; data: T } | { success: false; error: string } {
  try {
    const parsed = JSON.parse(json);
    const result = schema.safeParse(parsed);
    
    if (result.success) {
      return { success: true, data: result.data };
    }
    
    return { success: false, error: formatZodError(result.error) };
  } catch {
    return { success: false, error: 'Invalid JSON format' };
  }
}

// 타입 내보내기
export type VideoIdType = z.infer<typeof VideoIdSchema>;
export type YouTubeRequestType = z.infer<typeof YouTubeRequestSchema>;
export type YouTubeBatchRequestType = z.infer<typeof YouTubeBatchRequestSchema>;
export type VideoMetadataType = z.infer<typeof VideoMetadataSchema>;
export type TopicType = z.infer<typeof TopicSchema>;
export type PerspectiveType = z.infer<typeof PerspectiveSchema>;
export type ContentTypeType = z.infer<typeof ContentTypeSchema>;
export type VideoAnalysisType = z.infer<typeof VideoAnalysisSchema>;
export type AnalyzeRequestType = z.infer<typeof AnalyzeRequestSchema>;
