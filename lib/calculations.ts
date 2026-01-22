/**
 * 분석 결과 계산 유틸리티
 */

import type {
  VideoAnalysis,
  AnalysisSummary,
  TopicDistribution,
  PerspectiveDistribution,
  TypeDistribution,
  ViewingType,
  Badge,
  GamificationResult,
} from '@/types';

/**
 * 표준편차 계산
 */
function calculateStdDev(values: number[]): number {
  if (values.length === 0) return 0;
  
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  const squaredDiffs = values.map((value) => Math.pow(value - mean, 2));
  const avgSquaredDiff = squaredDiffs.reduce((a, b) => a + b, 0) / values.length;
  
  return Math.sqrt(avgSquaredDiff);
}

/**
 * 비디오 분석 결과를 요약으로 집계
 */
export function aggregateAnalysis(videos: VideoAnalysis[]): AnalysisSummary {
  const total = videos.length;
  if (total === 0) {
    return {
      topic: { entertainment: 0, knowledge: 0, selfDevelopment: 0, news: 0, lifestyle: 0, music: 0, gaming: 0, sports: 0 },
      perspective: { positive: 0, critical: 0, neutral: 0, educational: 0, motivational: 0, analytical: 0 },
      type: { shortForm: 0, longForm: 0, vlog: 0, tutorial: 0, review: 0 },
    };
  }

  // 주제별 카운트
  const topicCounts: TopicDistribution = {
    entertainment: 0,
    knowledge: 0,
    selfDevelopment: 0,
    news: 0,
    lifestyle: 0,
    music: 0,
    gaming: 0,
    sports: 0,
  };

  // 관점별 카운트
  const perspectiveCounts: PerspectiveDistribution = {
    positive: 0,
    critical: 0,
    neutral: 0,
    educational: 0,
    motivational: 0,
    analytical: 0,
  };

  // 유형별 카운트
  const typeCounts: TypeDistribution = {
    shortForm: 0,
    longForm: 0,
    vlog: 0,
    tutorial: 0,
    review: 0,
  };

  // 카운트 집계
  for (const video of videos) {
    if (video.topic in topicCounts) {
      topicCounts[video.topic]++;
    }
    if (video.perspective in perspectiveCounts) {
      perspectiveCounts[video.perspective]++;
    }
    if (video.type in typeCounts) {
      typeCounts[video.type]++;
    }
  }

  // 비율로 변환 (0-100)
  const toTopicPercentage = (counts: TopicDistribution): TopicDistribution => ({
    entertainment: Math.round((counts.entertainment / total) * 100),
    knowledge: Math.round((counts.knowledge / total) * 100),
    selfDevelopment: Math.round((counts.selfDevelopment / total) * 100),
    news: Math.round((counts.news / total) * 100),
    lifestyle: Math.round((counts.lifestyle / total) * 100),
    music: Math.round((counts.music / total) * 100),
    gaming: Math.round((counts.gaming / total) * 100),
    sports: Math.round((counts.sports / total) * 100),
  });

  const toPerspectivePercentage = (counts: PerspectiveDistribution): PerspectiveDistribution => ({
    positive: Math.round((counts.positive / total) * 100),
    critical: Math.round((counts.critical / total) * 100),
    neutral: Math.round((counts.neutral / total) * 100),
    educational: Math.round((counts.educational / total) * 100),
    motivational: Math.round((counts.motivational / total) * 100),
    analytical: Math.round((counts.analytical / total) * 100),
  });

  const toTypePercentage = (counts: TypeDistribution): TypeDistribution => ({
    shortForm: Math.round((counts.shortForm / total) * 100),
    longForm: Math.round((counts.longForm / total) * 100),
    vlog: Math.round((counts.vlog / total) * 100),
    tutorial: Math.round((counts.tutorial / total) * 100),
    review: Math.round((counts.review / total) * 100),
  });

  return {
    topic: toTopicPercentage(topicCounts),
    perspective: toPerspectivePercentage(perspectiveCounts),
    type: toTypePercentage(typeCounts),
  };
}

/**
 * 균형 점수 계산 (0-100)
 */
export function calculateBalanceScore(summary: AnalysisSummary): number {
  // 주요 주제 3개의 균형도
  const mainTopics = [
    summary.topic.entertainment,
    summary.topic.knowledge,
    summary.topic.selfDevelopment,
  ];
  const topicBalance = Math.max(0, 100 - calculateStdDev(mainTopics) * 3);

  // 주요 관점 3개의 균형도
  const mainPerspectives = [
    summary.perspective.positive,
    summary.perspective.critical,
    summary.perspective.neutral,
  ];
  const perspectiveBalance = Math.max(0, 100 - calculateStdDev(mainPerspectives) * 3);

  // 유형별 균형도 (숏폼/롱폼 50%가 이상적)
  const shortFormRatio = summary.type.shortForm;
  const typeBalance = 100 - Math.abs(50 - shortFormRatio);

  // 최종 점수 (가중 평균)
  const finalScore = (topicBalance * 0.4 + perspectiveBalance * 0.3 + typeBalance * 0.3);
  
  return Math.round(Math.min(100, Math.max(0, finalScore)));
}

/**
 * 시청 성향 타입 판정
 */
export function determineViewingType(summary: AnalysisSummary): ViewingType {
  const { topic, perspective, type } = summary;

  // 1. 균형잡힌 탐험가: 주요 주제가 모두 20-40% 범위
  const isBalanced = 
    topic.entertainment >= 20 && topic.entertainment <= 40 &&
    topic.knowledge >= 20 && topic.knowledge <= 40 &&
    topic.selfDevelopment >= 20 && topic.selfDevelopment <= 40;
  if (isBalanced) return 'balanced-explorer';

  // 2. 지식 탐구자: 지식 60%+, 롱폼 60%+
  if (topic.knowledge >= 60 && type.longForm >= 60) return 'knowledge-seeker';

  // 3. 자극 탐험가: 엔터 70%+, 숏폼 70%+
  if (topic.entertainment >= 70 && type.shortForm >= 70) return 'stimulus-addict';

  // 4. 동기부여 수집가: 자기계발 50%+, 긍정적/동기부여 60%+
  if (topic.selfDevelopment >= 50 && 
      (perspective.positive + perspective.motivational) >= 60) {
    return 'motivation-collector';
  }

  // 5. 비판적 분석가: 비판적 40%+, 롱폼 50%+
  if (perspective.critical >= 40 && type.longForm >= 50) return 'critical-analyst';

  // 6. 힐링 추구자: 라이프스타일 40%+, 긍정적 50%+
  if (topic.lifestyle >= 40 && perspective.positive >= 50) return 'healing-seeker';

  // 7. 정보 수집가: 뉴스 40%+, 중립적 40%+
  if (topic.news >= 40 && perspective.neutral >= 40) return 'info-collector';

  // 8. 기본값: 균형 추구자
  return 'balance-seeker';
}

/**
 * 획득 배지 확인
 */
export function checkBadges(
  summary: AnalysisSummary, 
  balanceScore: number,
  isFirstAnalysis: boolean = true
): Badge[] {
  const badges: Badge[] = [];

  // 첫 분석 배지
  if (isFirstAnalysis) {
    badges.push('first-analysis');
  }

  // 균형의 달인: 균형 점수 80점 이상
  if (balanceScore >= 80) {
    badges.push('balance-master');
  }

  // 다양성의 달인: 주요 주제가 모두 20-40% 범위
  const isTopicDiverse = 
    summary.topic.entertainment >= 20 && summary.topic.entertainment <= 40 &&
    summary.topic.knowledge >= 20 && summary.topic.knowledge <= 40 &&
    summary.topic.selfDevelopment >= 20 && summary.topic.selfDevelopment <= 40;
  if (isTopicDiverse) {
    badges.push('diversity-master');
  }

  // 깊이파는 연구자: 롱폼 70% 이상
  if (summary.type.longForm >= 70) {
    badges.push('deep-researcher');
  }

  // 비판적 사고자: 비판적 관점 40% 이상
  if (summary.perspective.critical >= 40) {
    badges.push('critical-thinker');
  }

  // 성장 마인드셋: 자기계발 50% 이상
  if (summary.topic.selfDevelopment >= 50) {
    badges.push('growth-mindset');
  }

  return badges;
}

/**
 * 상위 퍼센트 계산 (점수 기반 추정)
 */
export function calculateRank(balanceScore: number): string {
  // 점수 분포 추정 (정규분포 가정)
  if (balanceScore >= 90) return '상위 5%';
  if (balanceScore >= 80) return '상위 15%';
  if (balanceScore >= 70) return '상위 30%';
  if (balanceScore >= 60) return '상위 50%';
  if (balanceScore >= 50) return '상위 65%';
  if (balanceScore >= 40) return '상위 80%';
  return '상위 95%';
}

/**
 * 게이미피케이션 결과 종합 생성
 */
export function generateGamificationResult(
  videos: VideoAnalysis[],
  isFirstAnalysis: boolean = true
): GamificationResult {
  const summary = aggregateAnalysis(videos);
  const balanceScore = calculateBalanceScore(summary);
  const viewingType = determineViewingType(summary);
  const badges = checkBadges(summary, balanceScore, isFirstAnalysis);
  const rank = calculateRank(balanceScore);

  return {
    balanceScore,
    viewingType,
    badges,
    rank,
  };
}

/**
 * 별점 계산 (0-5)
 */
export function calculateStars(balanceScore: number): number {
  return Math.round(balanceScore / 20); // 0-100 -> 0-5
}
