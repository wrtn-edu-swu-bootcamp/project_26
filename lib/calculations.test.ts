/**
 * 분석 계산 유틸리티 함수 테스트
 */

import { describe, it, expect } from 'vitest';
import {
  aggregateAnalysis,
  calculateBalanceScore,
  determineViewingType,
  checkBadges,
  calculateRank,
  calculateStars,
} from './calculations';
import type { VideoAnalysis, AnalysisSummary } from '@/types';

describe('aggregateAnalysis', () => {
  it('빈 배열은 0% 분포 반환', () => {
    const result = aggregateAnalysis([]);
    expect(result.topic.entertainment).toBe(0);
    expect(result.perspective.positive).toBe(0);
    expect(result.type.shortForm).toBe(0);
  });

  it('단일 영상 분석 집계', () => {
    const videos: VideoAnalysis[] = [
      {
        videoId: 'test1',
        title: 'Test Video',
        channelTitle: 'Test Channel',
        thumbnailUrl: '',
        duration: 'PT5M',
        categoryId: 1,
        tags: [],
        description: '',
        publishedAt: '',
        topic: 'entertainment',
        perspective: 'positive',
        type: 'shortForm',
      },
    ];
    const result = aggregateAnalysis(videos);
    expect(result.topic.entertainment).toBe(100);
    expect(result.perspective.positive).toBe(100);
    expect(result.type.shortForm).toBe(100);
  });

  it('여러 영상 비율 계산', () => {
    const videos: VideoAnalysis[] = [
      {
        videoId: 'test1',
        title: 'Test 1',
        channelTitle: 'Channel',
        thumbnailUrl: '',
        duration: 'PT5M',
        categoryId: 1,
        tags: [],
        description: '',
        publishedAt: '',
        topic: 'entertainment',
        perspective: 'positive',
        type: 'shortForm',
      },
      {
        videoId: 'test2',
        title: 'Test 2',
        channelTitle: 'Channel',
        thumbnailUrl: '',
        duration: 'PT15M',
        categoryId: 1,
        tags: [],
        description: '',
        publishedAt: '',
        topic: 'knowledge',
        perspective: 'critical',
        type: 'longForm',
      },
      {
        videoId: 'test3',
        title: 'Test 3',
        channelTitle: 'Channel',
        thumbnailUrl: '',
        duration: 'PT10M',
        categoryId: 1,
        tags: [],
        description: '',
        publishedAt: '',
        topic: 'entertainment',
        perspective: 'positive',
        type: 'shortForm',
      },
      {
        videoId: 'test4',
        title: 'Test 4',
        channelTitle: 'Channel',
        thumbnailUrl: '',
        duration: 'PT20M',
        categoryId: 1,
        tags: [],
        description: '',
        publishedAt: '',
        topic: 'knowledge',
        perspective: 'neutral',
        type: 'longForm',
      },
    ];
    const result = aggregateAnalysis(videos);
    
    // 엔터: 2/4 = 50%
    expect(result.topic.entertainment).toBe(50);
    // 지식: 2/4 = 50%
    expect(result.topic.knowledge).toBe(50);
    // 긍정: 2/4 = 50%
    expect(result.perspective.positive).toBe(50);
    // 숏폼: 2/4 = 50%
    expect(result.type.shortForm).toBe(50);
    // 롱폼: 2/4 = 50%
    expect(result.type.longForm).toBe(50);
  });
});

describe('calculateBalanceScore', () => {
  it('완벽한 균형은 높은 점수', () => {
    const summary: AnalysisSummary = {
      topic: {
        entertainment: 33,
        knowledge: 33,
        selfDevelopment: 34,
        news: 0,
        lifestyle: 0,
        music: 0,
        gaming: 0,
        sports: 0,
      },
      perspective: {
        positive: 33,
        critical: 33,
        neutral: 34,
        educational: 0,
        motivational: 0,
        analytical: 0,
      },
      type: {
        shortForm: 50,
        longForm: 50,
        vlog: 0,
        tutorial: 0,
        review: 0,
      },
    };
    const score = calculateBalanceScore(summary);
    expect(score).toBeGreaterThan(85);
  });

  it('불균형은 낮은 점수', () => {
    const summary: AnalysisSummary = {
      topic: {
        entertainment: 100,
        knowledge: 0,
        selfDevelopment: 0,
        news: 0,
        lifestyle: 0,
        music: 0,
        gaming: 0,
        sports: 0,
      },
      perspective: {
        positive: 100,
        critical: 0,
        neutral: 0,
        educational: 0,
        motivational: 0,
        analytical: 0,
      },
      type: {
        shortForm: 100,
        longForm: 0,
        vlog: 0,
        tutorial: 0,
        review: 0,
      },
    };
    const score = calculateBalanceScore(summary);
    expect(score).toBeLessThan(50);
  });

  it('점수는 0-100 범위', () => {
    const summary: AnalysisSummary = {
      topic: {
        entertainment: 50,
        knowledge: 30,
        selfDevelopment: 20,
        news: 0,
        lifestyle: 0,
        music: 0,
        gaming: 0,
        sports: 0,
      },
      perspective: {
        positive: 40,
        critical: 30,
        neutral: 30,
        educational: 0,
        motivational: 0,
        analytical: 0,
      },
      type: {
        shortForm: 60,
        longForm: 40,
        vlog: 0,
        tutorial: 0,
        review: 0,
      },
    };
    const score = calculateBalanceScore(summary);
    expect(score).toBeGreaterThanOrEqual(0);
    expect(score).toBeLessThanOrEqual(100);
  });
});

describe('determineViewingType', () => {
  it('지식 60% + 롱폼 60% = knowledge-seeker', () => {
    const summary: AnalysisSummary = {
      topic: {
        entertainment: 20,
        knowledge: 60,
        selfDevelopment: 20,
        news: 0,
        lifestyle: 0,
        music: 0,
        gaming: 0,
        sports: 0,
      },
      perspective: {
        positive: 30,
        critical: 30,
        neutral: 40,
        educational: 0,
        motivational: 0,
        analytical: 0,
      },
      type: {
        shortForm: 30,
        longForm: 70,
        vlog: 0,
        tutorial: 0,
        review: 0,
      },
    };
    expect(determineViewingType(summary)).toBe('knowledge-seeker');
  });

  it('엔터 70% + 숏폼 70% = stimulus-addict', () => {
    const summary: AnalysisSummary = {
      topic: {
        entertainment: 70,
        knowledge: 20,
        selfDevelopment: 10,
        news: 0,
        lifestyle: 0,
        music: 0,
        gaming: 0,
        sports: 0,
      },
      perspective: {
        positive: 50,
        critical: 30,
        neutral: 20,
        educational: 0,
        motivational: 0,
        analytical: 0,
      },
      type: {
        shortForm: 80,
        longForm: 20,
        vlog: 0,
        tutorial: 0,
        review: 0,
      },
    };
    expect(determineViewingType(summary)).toBe('stimulus-addict');
  });

  it('균형잡힌 분포 = balanced-explorer', () => {
    const summary: AnalysisSummary = {
      topic: {
        entertainment: 33,
        knowledge: 33,
        selfDevelopment: 34,
        news: 0,
        lifestyle: 0,
        music: 0,
        gaming: 0,
        sports: 0,
      },
      perspective: {
        positive: 40,
        critical: 30,
        neutral: 30,
        educational: 0,
        motivational: 0,
        analytical: 0,
      },
      type: {
        shortForm: 50,
        longForm: 50,
        vlog: 0,
        tutorial: 0,
        review: 0,
      },
    };
    expect(determineViewingType(summary)).toBe('balanced-explorer');
  });

  it('자기계발 50% + 긍정/동기 60% = motivation-collector', () => {
    const summary: AnalysisSummary = {
      topic: {
        entertainment: 20,
        knowledge: 30,
        selfDevelopment: 50,
        news: 0,
        lifestyle: 0,
        music: 0,
        gaming: 0,
        sports: 0,
      },
      perspective: {
        positive: 40,
        critical: 20,
        neutral: 20,
        educational: 0,
        motivational: 20,
        analytical: 0,
      },
      type: {
        shortForm: 50,
        longForm: 50,
        vlog: 0,
        tutorial: 0,
        review: 0,
      },
    };
    expect(determineViewingType(summary)).toBe('motivation-collector');
  });
});

describe('checkBadges', () => {
  const summary: AnalysisSummary = {
    topic: {
      entertainment: 33,
      knowledge: 33,
      selfDevelopment: 34,
      news: 0,
      lifestyle: 0,
      music: 0,
      gaming: 0,
      sports: 0,
    },
    perspective: {
      positive: 30,
      critical: 40,
      neutral: 30,
      educational: 0,
      motivational: 0,
      analytical: 0,
    },
    type: {
      shortForm: 20,
      longForm: 80,
      vlog: 0,
      tutorial: 0,
      review: 0,
    },
  };

  it('첫 분석 배지 획득', () => {
    const badges = checkBadges(summary, 50, true);
    expect(badges).toContain('first-analysis');
  });

  it('점수 80+ = balance-master', () => {
    const badges = checkBadges(summary, 85, false);
    expect(badges).toContain('balance-master');
  });

  it('롱폼 70%+ = deep-researcher', () => {
    const badges = checkBadges(summary, 50, false);
    expect(badges).toContain('deep-researcher');
  });

  it('비판적 40%+ = critical-thinker', () => {
    const badges = checkBadges(summary, 50, false);
    expect(badges).toContain('critical-thinker');
  });

  it('다양성 조건 충족 = diversity-master', () => {
    const badges = checkBadges(summary, 50, false);
    expect(badges).toContain('diversity-master');
  });

  it('자기계발 50%+ = growth-mindset', () => {
    const highSelfDevSummary: AnalysisSummary = {
      ...summary,
      topic: {
        ...summary.topic,
        selfDevelopment: 50,
      },
    };
    const badges = checkBadges(highSelfDevSummary, 50, false);
    expect(badges).toContain('growth-mindset');
  });
});

describe('calculateRank', () => {
  it('90점 이상 = 상위 5%', () => {
    expect(calculateRank(95)).toBe('상위 5%');
  });

  it('80-89점 = 상위 15%', () => {
    expect(calculateRank(85)).toBe('상위 15%');
  });

  it('70-79점 = 상위 30%', () => {
    expect(calculateRank(75)).toBe('상위 30%');
  });

  it('60-69점 = 상위 50%', () => {
    expect(calculateRank(65)).toBe('상위 50%');
  });

  it('40점 미만 = 상위 95%', () => {
    expect(calculateRank(30)).toBe('상위 95%');
  });
});

describe('calculateStars', () => {
  it('100점 = 5개 별', () => {
    expect(calculateStars(100)).toBe(5);
  });

  it('80점 = 4개 별', () => {
    expect(calculateStars(80)).toBe(4);
  });

  it('60점 = 3개 별', () => {
    expect(calculateStars(60)).toBe(3);
  });

  it('40점 = 2개 별', () => {
    expect(calculateStars(40)).toBe(2);
  });

  it('20점 = 1개 별', () => {
    expect(calculateStars(20)).toBe(1);
  });

  it('0점 = 0개 별', () => {
    expect(calculateStars(0)).toBe(0);
  });
});
