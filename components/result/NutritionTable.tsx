/**
 * 정보 영양소 성분표 컴포넌트
 * 식품 영양 성분표 패러디 디자인
 */

import type { AnalysisSummary, Topic, Perspective, ContentType } from '@/types';

interface NutritionTableProps {
  summary: AnalysisSummary;
}

type StatusLevel = 'optimal' | 'warning' | 'danger';

interface CategoryItem {
  name: string;
  value: number;
  unit: string;
}

export function NutritionTable({ summary }: NutritionTableProps) {
  // 카테고리별 한글 이름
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

  const typeLabels: Record<ContentType, string> = {
    shortForm: '숏폼',
    longForm: '롱폼',
    vlog: '브이로그',
    tutorial: '튜토리얼',
    review: '리뷰',
  };

  // 상태 판정 (적정: 20-40%, 주의: 10-19% 또는 41-60%, 과다/부족: 10% 미만 또는 60% 초과)
  const getStatus = (value: number): StatusLevel => {
    if (value >= 20 && value <= 40) return 'optimal';
    if ((value >= 10 && value < 20) || (value > 40 && value <= 60)) return 'warning';
    return 'danger';
  };

  const getStatusColor = (status: StatusLevel) => {
    switch (status) {
      case 'optimal':
        return 'bg-forest-green';
      case 'warning':
        return 'bg-sunset-orange';
      case 'danger':
        return 'bg-red-500';
    }
  };

  const getStatusText = (status: StatusLevel) => {
    switch (status) {
      case 'optimal':
        return '적정';
      case 'warning':
        return '주의';
      case 'danger':
        return '불균형';
    }
  };

  const topicItems: CategoryItem[] = Object.entries(summary.topic).map(([key, value]) => ({
    name: topicLabels[key as Topic],
    value,
    unit: '%',
  }));

  const perspectiveItems: CategoryItem[] = Object.entries(summary.perspective).map(([key, value]) => ({
    name: perspectiveLabels[key as Perspective],
    value,
    unit: '%',
  }));

  const typeItems: CategoryItem[] = Object.entries(summary.type).map(([key, value]) => ({
    name: typeLabels[key as ContentType],
    value,
    unit: '%',
  }));

  return (
    <div className="bg-white rounded-xl sm:rounded-2xl shadow-soft p-5 sm:p-6 md:p-8 border border-leaf-green/20">
      <div className="space-y-5 sm:space-y-6">
        {/* 제목 */}
        <div className="text-center pb-3 sm:pb-4 border-b-2 border-forest-green">
          <h3 className="text-xl sm:text-2xl font-bold text-forest-green mb-1 sm:mb-2">
            정보 영양 성분표
          </h3>
          <p className="text-xs sm:text-sm text-deep-forest/60">
            YouTube Information Nutrition Facts
          </p>
        </div>

        {/* 주제별 섹션 */}
        <div>
          <h4 className="text-base sm:text-lg font-bold text-forest-green mb-3 sm:mb-4 flex items-center gap-2">
            <span className="text-lg sm:text-xl">📊</span>
            <span>주제별 구성</span>
          </h4>
          <div className="space-y-3">
            {topicItems.map((item) => {
              const status = getStatus(item.value);
              return (
                <NutritionRow
                  key={item.name}
                  item={item}
                  status={status}
                />
              );
            })}
          </div>
        </div>

        {/* 관점별 섹션 */}
        <div className="pt-3 sm:pt-4 border-t border-leaf-green/20">
          <h4 className="text-base sm:text-lg font-bold text-forest-green mb-3 sm:mb-4 flex items-center gap-2">
            <span className="text-lg sm:text-xl">👁️</span>
            <span>관점별 구성</span>
          </h4>
          <div className="space-y-2 sm:space-y-3">
            {perspectiveItems.map((item) => {
              const status = getStatus(item.value);
              return (
                <NutritionRow
                  key={item.name}
                  item={item}
                  status={status}
                />
              );
            })}
          </div>
        </div>

        {/* 유형별 섹션 */}
        <div className="pt-3 sm:pt-4 border-t border-leaf-green/20">
          <h4 className="text-base sm:text-lg font-bold text-forest-green mb-3 sm:mb-4 flex items-center gap-2">
            <span className="text-lg sm:text-xl">🎬</span>
            <span>유형별 구성</span>
          </h4>
          <div className="space-y-2 sm:space-y-3">
            {typeItems.map((item) => {
              const status = getStatus(item.value);
              return (
                <NutritionRow
                  key={item.name}
                  item={item}
                  status={status}
                />
              );
            })}
          </div>
        </div>

        {/* 하단 안내 */}
        <div className="pt-4 border-t-2 border-forest-green text-xs text-deep-forest/60 space-y-2">
          <p className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-forest-green" />
            <span>적정: 균형잡힌 비율 (20-40%)</span>
          </p>
          <p className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-sunset-orange" />
            <span>주의: 조금 치우친 비율 (10-19% 또는 41-60%)</span>
          </p>
          <p className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500" />
            <span>불균형: 매우 치우친 비율 (10% 미만 또는 60% 초과)</span>
          </p>
        </div>
      </div>
    </div>
  );
}

interface NutritionRowProps {
  item: CategoryItem;
  status: StatusLevel;
}

function NutritionRow({ item, status }: NutritionRowProps) {
  const getStatusColor = (status: StatusLevel) => {
    switch (status) {
      case 'optimal':
        return 'bg-forest-green';
      case 'warning':
        return 'bg-sunset-orange';
      case 'danger':
        return 'bg-red-500';
    }
  };

  const getStatusText = (status: StatusLevel) => {
    switch (status) {
      case 'optimal':
        return '적정';
      case 'warning':
        return '주의';
      case 'danger':
        return '불균형';
    }
  };

  return (
    <div className="flex items-center gap-2 sm:gap-4">
      {/* 카테고리명 */}
      <div className="w-20 sm:w-32 text-xs sm:text-sm font-medium text-deep-forest/80">
        {item.name}
      </div>

      {/* 프로그레스 바 */}
      <div className="flex-1 h-7 sm:h-8 bg-deep-forest/5 rounded-lg overflow-hidden relative">
        <div
          className={`h-full ${getStatusColor(status)} transition-all duration-1000 ease-out`}
          style={{ width: `${item.value}%` }}
        />
        <div className="absolute inset-0 flex items-center px-2 sm:px-3">
          <span className="text-xs sm:text-sm font-medium text-deep-forest/80 mix-blend-difference">
            {item.value}{item.unit}
          </span>
        </div>
      </div>

      {/* 상태 태그 */}
      <div className="w-12 sm:w-16">
        <span className={`text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full text-white ${getStatusColor(status)}`}>
          {getStatusText(status)}
        </span>
      </div>
    </div>
  );
}
