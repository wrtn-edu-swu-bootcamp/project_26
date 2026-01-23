/**
 * YouTube 영상 메타데이터 타입 정의
 */

export interface VideoMetadata {
  videoId: string;
  title: string;
  description: string;
  channelTitle: string;
  thumbnailUrl: string;
  duration: string; // ISO 8601 형식 (PT4M13S)
  categoryId: number;
  tags: string[];
  publishedAt: string;
}

export interface VideoAnalysis extends VideoMetadata {
  topic: Topic;
  perspective: Perspective;
  type: ContentType;
  confidence?: number; // 0.0-1.0 (optional)
}

export interface VideoWithAnalysis extends VideoMetadata {
  analysis?: VideoAnalysis;
}

// 3축 분류 타입
export type Topic = 
  | 'entertainment'     // 엔터테인먼트
  | 'knowledge'         // 지식/정보
  | 'selfDevelopment'   // 자기계발
  | 'news'              // 뉴스/시사
  | 'lifestyle'         // 라이프스타일
  | 'music'             // 음악
  | 'gaming'            // 게임
  | 'sports';           // 스포츠

export type Perspective = 
  | 'positive'    // 긍정적
  | 'critical'    // 비판적
  | 'neutral'     // 중립적
  | 'educational' // 교육적
  | 'motivational' // 동기부여
  | 'analytical'; // 분석적

export type ContentType = 
  | 'shortForm'   // 숏폼 (10분 미만)
  | 'longForm'    // 롱폼 (10분 이상)
  | 'vlog'        // 브이로그
  | 'tutorial'    // 튜토리얼
  | 'review';     // 리뷰

// 주제별 한글 라벨
export const TOPIC_LABELS: Record<Topic, string> = {
  entertainment: '엔터테인먼트',
  knowledge: '지식/정보',
  selfDevelopment: '자기계발',
  news: '뉴스/시사',
  lifestyle: '라이프스타일',
  music: '음악',
  gaming: '게임',
  sports: '스포츠',
};

// 관점별 한글 라벨
export const PERSPECTIVE_LABELS: Record<Perspective, string> = {
  positive: '긍정적',
  critical: '비판적',
  neutral: '중립적',
  educational: '교육적',
  motivational: '동기부여',
  analytical: '분석적',
};

// 유형별 한글 라벨
export const CONTENT_TYPE_LABELS: Record<ContentType, string> = {
  shortForm: '숏폼',
  longForm: '롱폼',
  vlog: '브이로그',
  tutorial: '튜토리얼',
  review: '리뷰',
};
