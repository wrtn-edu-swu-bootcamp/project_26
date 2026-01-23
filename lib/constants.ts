/**
 * 상수 및 설정값 정의
 */

import type { Topic, Perspective } from '@/types';

// 앱 설정
export const APP_CONFIG = {
  name: 'YT Balance',
  description: 'YouTube 정보편식 분석 서비스',
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  minVideos: 10,
  maxVideos: 30,
  recommendedVideos: 30,
} as const;

// API 설정
export const API_CONFIG = {
  youtube: {
    baseUrl: 'https://www.googleapis.com/youtube/v3',
    maxResults: 50,
    quotaPerDay: 10000,
    quotaPerVideo: 1, // videos.list 호출당
  },
  gemini: {
    model: 'gemini-2.5-flash', // 2026년 최신 무료 티어 지원 모델
    maxTokens: 8192,
    temperature: 0.3,
  },
  rateLimit: {
    requestsPerMinute: 30,
    requestsPerDay: 1000,
  },
} as const;

// 분석 기준 상세 설명
export const CLASSIFICATION_CRITERIA = {
  topic: {
    entertainment: {
      keywords: ['웃긴', '예능', '드라마', '영화', '게임', '먹방', '일상', 'vlog'],
      description: '재미와 즐거움을 위한 콘텐츠',
    },
    knowledge: {
      keywords: ['설명', '강의', '교육', '과학', '역사', '다큐', '분석', '해설'],
      description: '정보와 지식을 전달하는 콘텐츠',
    },
    selfDevelopment: {
      keywords: ['성장', '동기부여', '자기계발', '공부', '습관', '목표', '성공'],
      description: '자기 발전을 위한 콘텐츠',
    },
    news: {
      keywords: ['뉴스', '시사', '정치', '경제', '사회', '이슈', '논란'],
      description: '뉴스와 시사 관련 콘텐츠',
    },
    lifestyle: {
      keywords: ['일상', '루틴', '집꾸미기', '요리', '여행', '패션', '뷰티'],
      description: '라이프스타일 관련 콘텐츠',
    },
    music: {
      keywords: ['음악', '노래', '커버', '뮤직비디오', 'MV', '콘서트', '라이브'],
      description: '음악 관련 콘텐츠',
    },
    gaming: {
      keywords: ['게임', '플레이', '공략', '리뷰', 'e스포츠', '스트리밍'],
      description: '게임 관련 콘텐츠',
    },
    sports: {
      keywords: ['스포츠', '축구', '야구', '농구', '운동', '헬스', '경기'],
      description: '스포츠 관련 콘텐츠',
    },
  },
  perspective: {
    positive: {
      keywords: ['좋은', '최고', '추천', '장점', '성공', '감동', '행복'],
      description: '긍정적이고 낙관적인 관점',
    },
    critical: {
      keywords: ['문제', '비판', '단점', '논란', '반박', '팩트체크', '분석'],
      description: '비판적이고 분석적인 관점',
    },
    neutral: {
      keywords: ['객관적', '중립', '비교', '양면', '설명', '정보'],
      description: '균형잡힌 중립적 관점',
    },
    educational: {
      keywords: ['배움', '학습', '교육', '강의', '튜토리얼', '가이드'],
      description: '교육적인 관점',
    },
    motivational: {
      keywords: ['동기부여', '영감', '도전', '성장', '목표', '꿈'],
      description: '동기부여를 주는 관점',
    },
    analytical: {
      keywords: ['분석', '리뷰', '평가', '비교', '데이터', '통계'],
      description: '분석적인 관점',
    },
  },
} as const;

// 인사이트 템플릿
export const INSIGHT_TEMPLATES = {
  topic: {
    entertainment: {
      high: '엔터테인먼트 콘텐츠를 많이 시청하고 있어요. 재미있는 콘텐츠로 스트레스를 해소하는 것은 좋지만, 가끔은 지식이나 자기계발 콘텐츠도 시청해보세요!',
      low: '엔터테인먼트 콘텐츠 비중이 낮네요. 가끔은 가벼운 콘텐츠로 휴식을 취해보는 건 어떨까요?',
    },
    knowledge: {
      high: '지식 콘텐츠를 많이 시청하고 있어요. 학습 의욕이 대단해요! 다양한 분야로 관심을 넓혀보는 것도 좋을 거예요.',
      low: '지식 콘텐츠 비중이 낮네요. 관심 분야의 교육 콘텐츠를 찾아보면 새로운 인사이트를 얻을 수 있어요.',
    },
    selfDevelopment: {
      high: '자기계발에 열정적이시네요! 성장하려는 마음이 멋져요. 실천으로 이어지고 있는지 점검해보세요.',
      low: '자기계발 콘텐츠를 더 시청해보는 건 어떨까요? 작은 동기부여가 큰 변화를 만들 수 있어요.',
    },
  },
  perspective: {
    positive: {
      high: '긍정적인 콘텐츠를 많이 보고 있어요! 좋은 에너지를 받고 있네요. 가끔은 다양한 관점의 콘텐츠도 접해보세요.',
      low: '긍정적인 콘텐츠 비중이 낮네요. 가끔은 힐링되는 콘텐츠로 마음을 충전해보세요.',
    },
    critical: {
      high: '비판적 사고를 기르고 있네요! 다양한 관점을 보는 것은 중요해요. 긍정적인 콘텐츠와 균형을 맞춰보세요.',
      low: '비판적 시각의 콘텐츠도 가끔 보면 시야가 넓어질 수 있어요.',
    },
    neutral: {
      high: '균형잡힌 정보를 섭취하고 있네요! 객관적인 시각을 유지하는 것이 좋아요.',
      low: '가끔은 중립적인 시각의 콘텐츠도 찾아보세요. 다양한 관점을 이해하는 데 도움이 돼요.',
    },
  },
  type: {
    shortForm: {
      high: '숏폼 콘텐츠를 많이 보고 있어요. 빠르게 정보를 얻는 것도 좋지만, 깊이 있는 롱폼 콘텐츠도 시청해보세요.',
      low: '롱폼 콘텐츠를 선호하시네요! 집중력이 대단해요.',
    },
    longForm: {
      high: '롱폼 콘텐츠를 선호하시네요! 깊이 있는 학습을 즐기고 있어요.',
      low: '숏폼 위주로 시청하고 있네요. 가끔은 깊이 있는 롱폼 콘텐츠도 도전해보세요.',
    },
  },
} as const;

// 부족한 영역별 추천 키워드
export const KEYWORD_SUGGESTIONS: Record<Topic, string[]> = {
  entertainment: ['넷플릭스 추천', '웃긴 영상', '예능 하이라이트', '영화 리뷰'],
  knowledge: ['TED 강연', '과학 다큐', '역사 해설', '교양 프로그램'],
  selfDevelopment: ['동기부여 영상', '습관 만들기', '독서 추천', '목표 설정'],
  news: ['오늘의 뉴스', '시사 분석', '경제 동향', '글로벌 이슈'],
  lifestyle: ['일상 브이로그', '집꾸미기', '요리 레시피', '여행 영상'],
  music: ['인기 음악', '커버 곡', '뮤직비디오', '플레이리스트'],
  gaming: ['게임 리뷰', '플레이 영상', '게임 공략', '신작 게임'],
  sports: ['스포츠 하이라이트', '운동 루틴', '경기 분석', '헬스 가이드'],
};

export const PERSPECTIVE_KEYWORD_SUGGESTIONS: Record<Perspective, string[]> = {
  positive: ['긍정 마인드', '성공 스토리', '감동 영상', '힐링 콘텐츠'],
  critical: ['비판적 분석', '팩트체크', '심층 리뷰', '다른 관점'],
  neutral: ['객관적 비교', '중립 분석', '양면 검토', '균형잡힌 시각'],
  educational: ['강의 영상', '튜토리얼', '학습 가이드', '교육 채널'],
  motivational: ['동기부여', '명언', '성장 스토리', '도전 영상'],
  analytical: ['데이터 분석', '심층 분석', '통계 해설', '전문 리뷰'],
};

// YouTube 카테고리 ID 매핑
export const YOUTUBE_CATEGORY_MAP: Record<number, Topic> = {
  1: 'entertainment',   // Film & Animation
  2: 'entertainment',   // Autos & Vehicles
  10: 'music',          // Music
  15: 'entertainment',  // Pets & Animals
  17: 'sports',         // Sports
  18: 'entertainment',  // Short Movies
  19: 'lifestyle',      // Travel & Events
  20: 'gaming',         // Gaming
  21: 'entertainment',  // Videoblogging
  22: 'lifestyle',      // People & Blogs
  23: 'entertainment',  // Comedy
  24: 'entertainment',  // Entertainment
  25: 'news',           // News & Politics
  26: 'lifestyle',      // Howto & Style
  27: 'knowledge',      // Education
  28: 'knowledge',      // Science & Technology
  29: 'selfDevelopment', // Nonprofits & Activism
  30: 'entertainment',  // Movies
  31: 'entertainment',  // Anime/Animation
  32: 'entertainment',  // Action/Adventure
  33: 'entertainment',  // Classics
  34: 'entertainment',  // Comedy
  35: 'knowledge',      // Documentary
  36: 'entertainment',  // Drama
  37: 'entertainment',  // Family
  38: 'entertainment',  // Foreign
  39: 'entertainment',  // Horror
  40: 'entertainment',  // Sci-Fi/Fantasy
  41: 'entertainment',  // Thriller
  42: 'entertainment',  // Shorts
  43: 'entertainment',  // Shows
  44: 'entertainment',  // Trailers
};
