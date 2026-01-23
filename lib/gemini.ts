/**
 * Gemini AI 분석 유틸리티
 */

import { GoogleGenerativeAI } from '@google/generative-ai';
import type { VideoMetadata, VideoAnalysis, AnalysisResult, Insights, KeywordSuggestions } from '@/types';
import { API_CONFIG, KEYWORD_SUGGESTIONS, PERSPECTIVE_KEYWORD_SUGGESTIONS } from './constants';
import { aggregateAnalysis, generateGamificationResult } from './calculations';
import { GeminiAnalysisResponseSchema, safeJsonParse } from './validators';
import { isShortForm } from './youtube';

// Gemini 클라이언트 초기화 (서버사이드에서만 사용)
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured');
  }
  
  // 디버깅: API 키 로드 확인
  console.log('Gemini API Key loaded:', apiKey ? `${apiKey.substring(0, 10)}...` : 'NOT FOUND');
  console.log('Using model:', API_CONFIG.gemini.model);
  
  return new GoogleGenerativeAI(apiKey);
}

/**
 * 분석용 프롬프트 생성
 */
function createAnalysisPrompt(videos: VideoMetadata[]): string {
  const videoInfos = videos.map((video, index) => `
${index + 1}. [${video.videoId}]
   제목: ${video.title}
   채널: ${video.channelTitle}
   설명: ${video.description.slice(0, 300)}${video.description.length > 300 ? '...' : ''}
   태그: ${video.tags.slice(0, 10).join(', ')}
   길이: ${video.duration}
`).join('\n');

  return `당신은 YouTube 영상 분류 전문가입니다. 아래 ${videos.length}개의 영상을 분석하여 각 영상을 3가지 기준으로 분류해주세요.

## 분류 기준

### 1. 주제 (topic)
- entertainment: 엔터테인먼트, 예능, 드라마, 영화, 웃긴 영상
- knowledge: 지식, 정보, 교육, 과학, 역사, 다큐멘터리
- selfDevelopment: 자기계발, 동기부여, 습관, 목표, 성장
- news: 뉴스, 시사, 정치, 경제, 사회 이슈
- lifestyle: 일상, 라이프스타일, 요리, 여행, 뷰티
- music: 음악, 노래, 커버, 뮤직비디오
- gaming: 게임, 플레이 영상, 공략
- sports: 스포츠, 운동, 경기

### 2. 관점 (perspective)
- positive: 긍정적, 낙관적, 희망적
- critical: 비판적, 문제 제기, 분석적
- neutral: 중립적, 객관적, 균형잡힌
- educational: 교육적, 학습 목적
- motivational: 동기부여, 영감을 주는
- analytical: 분석적, 데이터 기반

### 3. 유형 (type)
- shortForm: 10분 미만의 짧은 영상
- longForm: 10분 이상의 긴 영상
- vlog: 일상 브이로그
- tutorial: 튜토리얼, 가이드
- review: 리뷰, 평가

## 분석할 영상 목록
${videoInfos}

## 응답 형식
반드시 아래 JSON 형식으로만 응답하세요. 다른 텍스트는 포함하지 마세요.

{
  "videos": [
    {
      "videoId": "영상ID",
      "topic": "주제",
      "perspective": "관점",
      "type": "유형",
      "confidence": 0.85
    }
  ]
}

## 주의사항
1. description(설명)을 우선적으로 분석하세요. 제목은 클릭베이트일 수 있습니다.
2. 각 영상마다 가장 적합한 분류를 하나씩만 선택하세요.
3. confidence는 분류 확신도로 0.5~1.0 사이 값으로 설정하세요.
4. 영상 길이(duration)를 참고하여 shortForm/longForm을 판단하세요. PT10M 미만이면 shortForm입니다.
5. 모든 ${videos.length}개 영상에 대해 응답해야 합니다.`;
}

/**
 * Gemini를 사용하여 영상 분석
 */
export async function analyzeVideosWithGemini(videos: VideoMetadata[]): Promise<VideoAnalysis[]> {
  const genAI = getGeminiClient();
  const model = genAI.getGenerativeModel({ 
    model: API_CONFIG.gemini.model,
    generationConfig: {
      temperature: API_CONFIG.gemini.temperature,
      maxOutputTokens: API_CONFIG.gemini.maxTokens,
      responseMimeType: 'application/json',
    },
  });

  const prompt = createAnalysisPrompt(videos);
  
  try {
    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();

    // JSON 파싱 및 검증
    const parseResult = safeJsonParse(text, GeminiAnalysisResponseSchema);
    
    if (!parseResult.success) {
      console.error('Gemini response validation failed:', parseResult.error);
      // 폴백: 기본 분류 반환
      return videos.map((video) => ({
        ...video,
        topic: 'entertainment' as const,
        perspective: 'neutral' as const,
        type: isShortForm(video.duration) ? 'shortForm' as const : 'longForm' as const,
        confidence: 0.5,
      }));
    }

    // videoId 매핑 확인 및 누락된 영상 처리
    const analysisMap = new Map(
      parseResult.data.videos.map((v) => [v.videoId, v])
    );

    return videos.map((video): VideoAnalysis => {
      const analysis = analysisMap.get(video.videoId);
      if (analysis) {
        return {
          ...video,
          topic: analysis.topic,
          perspective: analysis.perspective,
          type: analysis.type,
          confidence: analysis.confidence ?? 0.8,
        };
      }
      // 누락된 영상에 대한 기본 분류
      return {
        ...video,
        topic: 'entertainment',
        perspective: 'neutral',
        type: isShortForm(video.duration) ? 'shortForm' : 'longForm',
        confidence: 0.5,
      };
    });
  } catch (error) {
    console.error('Gemini API error:', error);
    
    // 할당량 초과 에러 처리
    if (error && typeof error === 'object') {
      const apiError = error as any;
      
      // 429 Too Many Requests 에러
      if (apiError.status === 429 || apiError.message?.includes('quota') || apiError.message?.includes('429')) {
        const retryAfter = apiError.retryDelay || apiError.errorDetails?.[0]?.retryDelay || 60;
        const errorMessage = apiError.message || '';
        
        // 할당량이 0인 경우 (무료 티어 미활성화 또는 키 문제)
        if (errorMessage.includes('limit: 0')) {
          throw new Error(
            'Gemini API 무료 티어 할당량이 설정되지 않았습니다.\n\n' +
            '해결 방법:\n' +
            '1. Google Cloud Console (https://console.cloud.google.com/) 접속\n' +
            '2. 프로젝트 선택 → "API 및 서비스" > "라이브러리"\n' +
            '3. "Generative Language API" 검색 후 "사용 설정" 클릭\n' +
            '4. "API 및 서비스" > "할당량"에서 무료 티어 할당량 확인\n' +
            '5. 또는 Google AI Studio (https://aistudio.google.com/)에서 새 프로젝트 생성 후 API 키 재발급'
          );
        }
        
        // 일반적인 할당량 초과
        throw new Error(`Gemini API 할당량이 초과되었습니다. 약 ${Math.ceil(retryAfter)}초 후 다시 시도해주세요.`);
      }
      
      // API 키 관련 에러
      if (apiError.message?.includes('API key') || apiError.message?.includes('authentication')) {
        throw new Error('Gemini API 키가 유효하지 않습니다. .env.local 파일의 GEMINI_API_KEY를 확인해주세요.');
      }
    }
    
    throw new Error('영상 분석 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
  }
}

/**
 * 분석 결과를 기반으로 인사이트 생성
 */
export function generateInsights(videos: VideoAnalysis[]): Insights {
  const summary = aggregateAnalysis(videos);
  
  // 주제별 인사이트
  let topicInsight = '';
  const topicEntries = Object.entries(summary.topic) as [keyof typeof summary.topic, number][];
  const topTopic = topicEntries.reduce((a, b) => (b[1] > a[1] ? b : a));
  const lowTopic = topicEntries.filter(([_, v]) => v > 0).reduce((a, b) => (b[1] < a[1] ? b : a), topTopic);
  
  topicInsight = `가장 많이 보는 주제는 "${topTopic[0]}" (${topTopic[1]}%)이고, `;
  topicInsight += `상대적으로 "${lowTopic[0]}" 콘텐츠는 적게 보고 있어요.`;

  // 관점별 인사이트
  let perspectiveInsight = '';
  const perspectiveEntries = Object.entries(summary.perspective) as [keyof typeof summary.perspective, number][];
  const topPerspective = perspectiveEntries.reduce((a, b) => (b[1] > a[1] ? b : a));
  
  perspectiveInsight = `주로 "${topPerspective[0]}" 관점의 콘텐츠를 선호하고 있어요.`;

  // 유형별 인사이트
  let typeInsight = '';
  if (summary.type.shortForm > 70) {
    typeInsight = '숏폼 콘텐츠를 주로 시청하고 있어요. 가끔은 깊이 있는 롱폼 콘텐츠도 도전해보세요!';
  } else if (summary.type.longForm > 70) {
    typeInsight = '롱폼 콘텐츠를 선호하시네요! 집중력과 깊이 있는 학습을 즐기고 있어요.';
  } else {
    typeInsight = '숏폼과 롱폼을 균형있게 시청하고 있어요!';
  }

  // 종합 인사이트
  const gamification = generateGamificationResult(videos);
  let overallInsight = '';
  if (gamification.balanceScore >= 80) {
    overallInsight = '균형잡힌 시청 습관을 가지고 있어요! 다양한 분야에 관심을 가지고 있네요.';
  } else if (gamification.balanceScore >= 60) {
    overallInsight = '전반적으로 좋은 시청 습관이에요. 조금 더 다양한 분야를 탐색해보면 어떨까요?';
  } else {
    overallInsight = '특정 분야에 집중하고 있어요. 가끔은 새로운 분야의 콘텐츠도 도전해보세요!';
  }

  return {
    topic: topicInsight,
    perspective: perspectiveInsight,
    type: typeInsight,
    overall: overallInsight,
  };
}

/**
 * 부족한 영역에 대한 키워드 추천
 */
export function generateKeywordSuggestions(videos: VideoAnalysis[]): KeywordSuggestions {
  const summary = aggregateAnalysis(videos);
  
  // 부족한 주제 찾기 (20% 미만)
  const topicEntries = Object.entries(summary.topic) as [keyof typeof summary.topic, number][];
  const lowTopics = topicEntries
    .filter(([_, value]) => value < 20)
    .sort((a, b) => a[1] - b[1])
    .slice(0, 3);

  const topicKeywords = lowTopics.flatMap(([topic]) => 
    KEYWORD_SUGGESTIONS[topic]?.slice(0, 2) || []
  );

  // 부족한 관점 찾기
  const perspectiveEntries = Object.entries(summary.perspective) as [keyof typeof summary.perspective, number][];
  const lowPerspectives = perspectiveEntries
    .filter(([_, value]) => value < 15)
    .sort((a, b) => a[1] - b[1])
    .slice(0, 2);

  const perspectiveKeywords = lowPerspectives.flatMap(([perspective]) =>
    PERSPECTIVE_KEYWORD_SUGGESTIONS[perspective]?.slice(0, 2) || []
  );

  return {
    topic: topicKeywords.slice(0, 5),
    perspective: perspectiveKeywords.slice(0, 3),
  };
}

/**
 * 전체 분석 결과 생성
 */
export async function generateFullAnalysis(
  videos: VideoMetadata[]
): Promise<AnalysisResult> {
  // 1. Gemini로 영상 분석
  const videoAnalyses = await analyzeVideosWithGemini(videos);
  
  // 2. 분석 결과 집계
  const summary = aggregateAnalysis(videoAnalyses);
  
  // 3. 게이미피케이션 결과 생성
  const gamification = generateGamificationResult(videoAnalyses);
  
  // 4. 인사이트 생성
  const insights = generateInsights(videoAnalyses);
  
  // 5. 키워드 추천
  const keywords = generateKeywordSuggestions(videoAnalyses);

  return {
    videos: videoAnalyses,
    summary,
    gamification,
    insights,
    keywords,
    analyzedAt: new Date().toISOString(),
  };
}
