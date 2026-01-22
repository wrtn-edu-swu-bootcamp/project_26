/**
 * 분석 결과 관련 타입 정의
 */

import type { VideoAnalysis, Topic, Perspective, ContentType } from './video';

// 시청 성향 8가지 타입
export type ViewingType = 
  | 'balanced-explorer'    // 균형잡힌 탐험가
  | 'knowledge-seeker'     // 지식 탐구자
  | 'stimulus-addict'      // 자극 중독자
  | 'motivation-collector' // 동기부여 수집가
  | 'critical-analyst'     // 비판적 분석가
  | 'healing-seeker'       // 힐링 추구자
  | 'info-collector'       // 정보 수집가
  | 'balance-seeker';      // 균형 추구자

// 배지 6가지 타입
export type Badge = 
  | 'first-analysis'    // 첫 분석
  | 'balance-master'    // 균형의 달인
  | 'diversity-master'  // 다양성의 달인
  | 'deep-researcher'   // 깊이파는 연구자
  | 'critical-thinker'  // 비판적 사고자
  | 'growth-mindset';   // 성장 마인드셋

// 주제별 분포
export interface TopicDistribution {
  entertainment: number;
  knowledge: number;
  selfDevelopment: number;
  news: number;
  lifestyle: number;
  music: number;
  gaming: number;
  sports: number;
}

// 관점별 분포
export interface PerspectiveDistribution {
  positive: number;
  critical: number;
  neutral: number;
  educational: number;
  motivational: number;
  analytical: number;
}

// 유형별 분포
export interface TypeDistribution {
  shortForm: number;
  longForm: number;
  vlog: number;
  tutorial: number;
  review: number;
}

// 분석 요약
export interface AnalysisSummary {
  topic: TopicDistribution;
  perspective: PerspectiveDistribution;
  type: TypeDistribution;
}

// 게이미피케이션 결과
export interface GamificationResult {
  balanceScore: number;      // 0-100
  viewingType: ViewingType;  // 8가지 중 1개
  badges: Badge[];           // 획득한 배지 목록
  rank: string;              // "상위 30%"
}

// 인사이트
export interface Insights {
  topic: string;
  perspective: string;
  type: string;
  overall: string;
}

// 추천 키워드
export interface KeywordSuggestions {
  topic: string[];
  perspective: string[];
}

// 전체 분석 결과
export interface AnalysisResult {
  videos: VideoAnalysis[];
  summary: AnalysisSummary;
  gamification: GamificationResult;
  insights: Insights;
  keywords: KeywordSuggestions;
  analyzedAt: string;
}

// 시청 성향 타입별 정보
export interface ViewingTypeInfo {
  id: ViewingType;
  name: string;
  emoji: string;
  description: string;
  characteristics: string[];
}

// 배지 정보
export interface BadgeInfo {
  id: Badge;
  name: string;
  emoji: string;
  description: string;
  condition: string;
}

// 시청 성향 타입 상세 정보
export const VIEWING_TYPE_INFO: Record<ViewingType, ViewingTypeInfo> = {
  'balanced-explorer': {
    id: 'balanced-explorer',
    name: '균형잡힌 탐험가',
    emoji: '🌍',
    description: '다양한 분야를 균형있게 탐색하는 당신!',
    characteristics: ['호기심이 왕성함', '다양한 관점 수용', '열린 마음'],
  },
  'knowledge-seeker': {
    id: 'knowledge-seeker',
    name: '지식 탐구자',
    emoji: '📚',
    description: '깊이 있는 지식 콘텐츠를 선호하는 당신!',
    characteristics: ['학습 욕구가 강함', '롱폼 콘텐츠 선호', '심층 분석 좋아함'],
  },
  'stimulus-addict': {
    id: 'stimulus-addict',
    name: '자극 탐험가',
    emoji: '🎢',
    description: '재미있고 자극적인 콘텐츠를 즐기는 당신!',
    characteristics: ['숏폼 콘텐츠 선호', '엔터테인먼트 중심', '빠른 전환'],
  },
  'motivation-collector': {
    id: 'motivation-collector',
    name: '동기부여 수집가',
    emoji: '💪',
    description: '자기계발과 동기부여 콘텐츠를 즐기는 당신!',
    characteristics: ['목표 지향적', '긍정적 콘텐츠 선호', '성장 추구'],
  },
  'critical-analyst': {
    id: 'critical-analyst',
    name: '비판적 분석가',
    emoji: '🔍',
    description: '비판적 시각으로 콘텐츠를 분석하는 당신!',
    characteristics: ['분석적 사고', '비판적 관점', '깊이 있는 이해'],
  },
  'healing-seeker': {
    id: 'healing-seeker',
    name: '힐링 추구자',
    emoji: '🌿',
    description: '편안하고 힐링되는 콘텐츠를 즐기는 당신!',
    characteristics: ['감성적', '라이프스타일 관심', '여유로움 추구'],
  },
  'info-collector': {
    id: 'info-collector',
    name: '정보 수집가',
    emoji: '📰',
    description: '다양한 정보를 빠르게 수집하는 당신!',
    characteristics: ['정보 탐색 능력', '뉴스/시사 관심', '트렌드 파악'],
  },
  'balance-seeker': {
    id: 'balance-seeker',
    name: '균형 추구자',
    emoji: '⚖️',
    description: '균형잡힌 시청 습관을 가진 당신!',
    characteristics: ['자기 인식 높음', '균형 중시', '의식적 소비'],
  },
};

// 배지 상세 정보
export const BADGE_INFO: Record<Badge, BadgeInfo> = {
  'first-analysis': {
    id: 'first-analysis',
    name: '첫 분석',
    emoji: '🏆',
    description: '첫 번째 분석을 완료했습니다!',
    condition: '첫 분석 완료 시 획득',
  },
  'balance-master': {
    id: 'balance-master',
    name: '균형의 달인',
    emoji: '⚖️',
    description: '균형 점수 80점 이상을 달성했습니다!',
    condition: '균형 점수 80점 이상',
  },
  'diversity-master': {
    id: 'diversity-master',
    name: '다양성의 달인',
    emoji: '🌈',
    description: '모든 주제 영역을 고르게 시청합니다!',
    condition: '모든 주제 20-40% 범위',
  },
  'deep-researcher': {
    id: 'deep-researcher',
    name: '깊이파는 연구자',
    emoji: '🔬',
    description: '롱폼 콘텐츠를 많이 시청합니다!',
    condition: '롱폼 콘텐츠 70% 이상',
  },
  'critical-thinker': {
    id: 'critical-thinker',
    name: '비판적 사고자',
    emoji: '🧠',
    description: '비판적 관점의 콘텐츠를 많이 시청합니다!',
    condition: '비판적 관점 40% 이상',
  },
  'growth-mindset': {
    id: 'growth-mindset',
    name: '성장 마인드셋',
    emoji: '🌱',
    description: '자기계발 콘텐츠를 많이 시청합니다!',
    condition: '자기계발 콘텐츠 50% 이상',
  },
};
