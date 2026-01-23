/**
 * 막대 차트 컴포넌트
 * 30개 영상의 개별 분포 표시
 */

'use client';

import { useState } from 'react';
import {
  BarChart as RechartsBarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import type { VideoAnalysis, Topic, Perspective, ContentType } from '@/types';

interface BarChartProps {
  videos: VideoAnalysis[];
}

type ChartMode = 'topic' | 'perspective' | 'type';

// 카테고리별 색상 매핑 (DonutChart와 동일)
const TOPIC_COLORS: Record<Topic, string> = {
  entertainment: '#FF7043',
  knowledge: '#42A5F5',
  selfDevelopment: '#66BB6A',
  news: '#FFA726',
  lifestyle: '#EC407A',
  music: '#AB47BC',
  gaming: '#26C6DA',
  sports: '#EF5350',
};

const PERSPECTIVE_COLORS: Record<Perspective, string> = {
  positive: '#66BB6A',
  critical: '#EF5350',
  neutral: '#78909C',
  educational: '#42A5F5',
  motivational: '#FFA726',
  analytical: '#AB47BC',
};

const TYPE_COLORS: Record<ContentType, string> = {
  shortForm: '#FF7043',
  longForm: '#42A5F5',
  vlog: '#EC407A',
  tutorial: '#66BB6A',
  review: '#FFA726',
};

const CATEGORY_LABELS = {
  topic: {
    entertainment: '엔터', knowledge: '지식', selfDevelopment: '자기계발',
    news: '뉴스', lifestyle: '라이프', music: '음악', gaming: '게임', sports: '스포츠'
  },
  perspective: {
    positive: '긍정', critical: '비판', neutral: '중립',
    educational: '교육', motivational: '동기', analytical: '분석'
  },
  type: {
    shortForm: '숏폼', longForm: '롱폼', vlog: '브이로그',
    tutorial: '튜토리얼', review: '리뷰'
  }
};

export function BarChart({ videos }: BarChartProps) {
  const [mode, setMode] = useState<ChartMode>('topic');

  // 영상별 데이터 구성
  const data = videos.map((video, index) => ({
    index: index + 1,
    name: video.title.slice(0, 20) + '...',
    value: 1,
    category: mode === 'topic' ? video.topic : mode === 'perspective' ? video.perspective : video.type,
    fullTitle: video.title,
  }));

  // 카테고리별 색상 가져오기
  const getColor = (category: string) => {
    if (mode === 'topic') return TOPIC_COLORS[category as Topic];
    if (mode === 'perspective') return PERSPECTIVE_COLORS[category as Perspective];
    return TYPE_COLORS[category as ContentType];
  };

  // 커스텀 툴팁
  const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ payload: { index: number; fullTitle: string; category: string } }> }) => {
    if (!active || !payload || !payload.length) return null;

    const data = payload[0].payload;
    const labels = CATEGORY_LABELS[mode];
    const categoryLabel = labels[data.category as keyof typeof labels];

    return (
      <div className="bg-white border border-leaf-green/20 rounded-lg p-3 shadow-lg max-w-xs">
        <p className="font-medium text-forest-green mb-1">
          영상 #{data.index}
        </p>
        <p className="text-sm text-deep-forest/80 mb-2">
          {data.fullTitle}
        </p>
        <p className="text-xs text-deep-forest/60">
          분류: <span className="font-medium">{categoryLabel}</span>
        </p>
      </div>
    );
  };

  return (
    <div className="w-full h-full">
      <div className="mb-3 sm:mb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex-1">
          <h4 className="text-base sm:text-lg font-bold text-forest-green mb-1 sm:mb-2">
            영상별 분포
          </h4>
          <p className="text-xs sm:text-sm text-deep-forest/60">
            각 영상의 분류를 확인해보세요
          </p>
        </div>

        {/* 모드 선택 탭 */}
        <div className="flex gap-1 sm:gap-2 bg-leaf-green/10 p-1 rounded-lg w-full sm:w-auto">
          <button
            onClick={() => setMode('topic')}
            className={`flex-1 sm:flex-none px-2 sm:px-3 py-2 sm:py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors min-h-[44px] sm:min-h-0 ${
              mode === 'topic'
                ? 'bg-forest-green text-white'
                : 'text-deep-forest/60 hover:text-forest-green'
            }`}
          >
            주제
          </button>
          <button
            onClick={() => setMode('perspective')}
            className={`flex-1 sm:flex-none px-2 sm:px-3 py-2 sm:py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors min-h-[44px] sm:min-h-0 ${
              mode === 'perspective'
                ? 'bg-forest-green text-white'
                : 'text-deep-forest/60 hover:text-forest-green'
            }`}
          >
            관점
          </button>
          <button
            onClick={() => setMode('type')}
            className={`flex-1 sm:flex-none px-2 sm:px-3 py-2 sm:py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors min-h-[44px] sm:min-h-0 ${
              mode === 'type'
                ? 'bg-forest-green text-white'
                : 'text-deep-forest/60 hover:text-forest-green'
            }`}
          >
            유형
          </button>
        </div>
      </div>

      {/* 차트 - 가로 스크롤 가능 */}
      <div className="overflow-x-auto -mx-2 sm:mx-0">
        <div style={{ minWidth: '600px' }} className="sm:min-w-[800px] px-2 sm:px-0">
          <div 
            role="img"
            aria-label={`영상별 ${mode === 'topic' ? '주제' : mode === 'perspective' ? '관점' : '유형'} 분포 막대 차트`}
          >
            <ResponsiveContainer 
              width="100%" 
              height={300} 
              className="sm:!h-[400px]"
            >
              <RechartsBarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#A8D5A799" />
              <XAxis
                dataKey="index"
                tick={{ fill: '#1B3A1A99', fontSize: 12 }}
                label={{ value: '영상 번호', position: 'insideBottom', offset: -5 }}
              />
              <YAxis
                tick={{ fill: '#1B3A1A99', fontSize: 12 }}
                label={{ value: '영상', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar
                dataKey="value"
                fill="#6BA96C"
                radius={[4, 4, 0, 0]}
                animationBegin={0}
                animationDuration={1000}
                animationEasing="ease-out"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={getColor(entry.category)} />
                ))}
              </Bar>
            </RechartsBarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* 범례 */}
      <div className="mt-3 sm:mt-4 flex flex-wrap gap-2 sm:gap-3 justify-center">
        {Object.entries(CATEGORY_LABELS[mode]).map(([key, label]) => (
          <div key={key} className="flex items-center gap-1.5 sm:gap-2">
            <div
              className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full flex-shrink-0"
              style={{ backgroundColor: getColor(key) }}
            />
            <span className="text-xs text-deep-forest/70">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
