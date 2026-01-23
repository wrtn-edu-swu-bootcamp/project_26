/**
 * 키워드 추천 컴포넌트
 * 부족한 영역의 추천 키워드 표시
 */

import type { AnalysisSummary, Topic, Perspective } from '@/types';
import { KEYWORD_SUGGESTIONS, PERSPECTIVE_KEYWORD_SUGGESTIONS } from '@/lib/constants';
import { Button } from '@/components/shared';

interface KeywordSuggestionsProps {
  summary: AnalysisSummary;
}

export function KeywordSuggestions({ summary }: KeywordSuggestionsProps) {
  // 부족한 주제 찾기 (20% 미만)
  const lowTopics = Object.entries(summary.topic)
    .filter(([_, value]) => value < 20)
    .map(([key]) => key as Topic);

  // 부족한 관점 찾기 (15% 미만)
  const lowPerspectives = Object.entries(summary.perspective)
    .filter(([_, value]) => value < 15)
    .map(([key]) => key as Perspective);

  // 주제별 키워드 (각 주제당 3개)
  const topicKeywords = lowTopics.flatMap(topic => 
    KEYWORD_SUGGESTIONS[topic].slice(0, 3)
  );

  // 관점별 키워드 (각 관점당 2개)
  const perspectiveKeywords = lowPerspectives.flatMap(perspective => 
    PERSPECTIVE_KEYWORD_SUGGESTIONS[perspective].slice(0, 2)
  );

  // 전체 키워드 통합
  const allKeywords = [...topicKeywords, ...perspectiveKeywords];

  // 부족한 영역이 없으면 다른 메시지 표시
  if (allKeywords.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-soft p-8 border border-leaf-green/20 text-center">
        <div className="text-6xl mb-4">🎉</div>
        <h3 className="text-2xl font-bold text-forest-green mb-3">
          완벽한 균형이에요!
        </h3>
        <p className="text-deep-forest/70 mb-6">
          모든 영역이 균형잡혀 있어서 추가 추천 키워드가 없어요.<br />
          현재의 시청 패턴을 계속 유지해보세요!
        </p>
        <Button
          variant="primary"
          onClick={() => window.open('https://www.youtube.com', '_blank')}
        >
          YouTube 둘러보기
        </Button>
      </div>
    );
  }

  // 주제명 매핑
  const topicLabels: Record<Topic, string> = {
    entertainment: '엔터테인먼트',
    knowledge: '지식',
    selfDevelopment: '자기계발',
    news: '뉴스',
    lifestyle: '라이프스타일',
    music: '음악',
    gaming: '게임',
    sports: '스포츠',
  };

  const perspectiveLabels: Record<Perspective, string> = {
    positive: '긍정적',
    critical: '비판적',
    neutral: '중립적',
    educational: '교육적',
    motivational: '동기부여',
    analytical: '분석적',
  };

  return (
    <div className="bg-white rounded-xl sm:rounded-2xl shadow-soft p-5 sm:p-6 md:p-8 border border-leaf-green/20">
      <div className="space-y-5 sm:space-y-6">
        {/* 제목 */}
        <div className="text-center">
          <h3 className="text-xl sm:text-2xl font-bold text-forest-green mb-2">
            추천 키워드
          </h3>
          <p className="text-xs sm:text-sm text-deep-forest/60">
            부족한 영역을 채워줄 콘텐츠를 추천해드려요
          </p>
        </div>

        {/* 부족한 영역 표시 */}
        {lowTopics.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-forest-green flex items-center gap-2">
              <span>📊</span>
              <span>부족한 주제</span>
            </h4>
            <div className="flex flex-wrap gap-2">
              {lowTopics.map((topic) => (
                <span
                  key={topic}
                  className="px-3 py-1 bg-sunset-orange/10 text-sunset-orange rounded-full text-sm font-medium"
                >
                  {topicLabels[topic]}
                </span>
              ))}
            </div>
          </div>
        )}

        {lowPerspectives.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-forest-green flex items-center gap-2">
              <span>👁️</span>
              <span>부족한 관점</span>
            </h4>
            <div className="flex flex-wrap gap-2">
              {lowPerspectives.map((perspective) => (
                <span
                  key={perspective}
                  className="px-3 py-1 bg-sky-blue/10 text-sky-blue rounded-full text-sm font-medium"
                >
                  {perspectiveLabels[perspective]}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* 키워드 버튼 */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-forest-green flex items-center gap-2">
            <span>🔍</span>
            <span>검색해보세요</span>
          </h4>
          <div className="flex flex-wrap gap-3">
            {allKeywords.map((keyword, index) => (
              <a
                key={`${keyword}-${index}`}
                href={`https://www.youtube.com/results?search_query=${encodeURIComponent(keyword)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-forest-green to-leaf-green text-white rounded-full text-sm font-medium hover:shadow-lg transition-all duration-300 hover:scale-105 min-h-[44px]"
              >
                <span>{keyword}</span>
                <span className="text-xs">🔗</span>
              </a>
            ))}
          </div>
        </div>

        {/* 안내 메시지 */}
        <div className="mt-6 p-4 bg-leaf-green/10 rounded-xl">
          <p className="text-sm text-deep-forest/70 text-center">
            💡 클릭하면 YouTube에서 해당 키워드로 검색할 수 있어요
          </p>
        </div>
      </div>
    </div>
  );
}
