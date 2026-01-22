/**
 * 타입 정의 통합 내보내기
 */

// Video 관련 타입
export type {
  VideoMetadata,
  VideoAnalysis,
  VideoWithAnalysis,
  Topic,
  Perspective,
  ContentType,
} from './video';

export {
  TOPIC_LABELS,
  PERSPECTIVE_LABELS,
  CONTENT_TYPE_LABELS,
} from './video';

// Analysis 관련 타입
export type {
  ViewingType,
  Badge,
  TopicDistribution,
  PerspectiveDistribution,
  TypeDistribution,
  AnalysisSummary,
  GamificationResult,
  Insights,
  KeywordSuggestions,
  AnalysisResult,
  ViewingTypeInfo,
  BadgeInfo,
} from './analysis';

export {
  VIEWING_TYPE_INFO,
  BADGE_INFO,
} from './analysis';

// API 관련 타입
export type {
  ErrorCode,
  APIError,
  APISuccess,
  APIResponse,
  YouTubeRequest,
  YouTubeResponse,
  YouTubeBatchRequest,
  YouTubeBatchSuccessData,
  YouTubeBatchResponse,
  AnalyzeRequest,
  AnalyzeResponse,
  RateLimitInfo,
  HealthCheckResponse,
} from './api';

// Chart 관련 타입
export type {
  RadarChartData,
  DonutChartData,
  BarChartData,
  ChartConfig,
  BaseChartProps,
  RadarChartProps,
  DonutChartProps,
  BarChartProps,
} from './chart';

export {
  CHART_COLORS,
} from './chart';
