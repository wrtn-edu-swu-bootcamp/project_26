/**
 * 도넛 차트 컴포넌트
 * 주제별, 관점별, 유형별 분포 표시
 */

'use client';

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from 'recharts';
import type { AnalysisSummary, Topic, Perspective, ContentType } from '@/types';

interface DonutChartProps {
  summary: AnalysisSummary;
  type: 'topic' | 'perspective' | 'contentType';
}

// 카테고리별 색상 매핑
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

// 카테고리 한글 이름 매핑
const TOPIC_LABELS: Record<Topic, string> = {
  entertainment: '엔터테인먼트',
  knowledge: '지식',
  selfDevelopment: '자기계발',
  news: '뉴스',
  lifestyle: '라이프스타일',
  music: '음악',
  gaming: '게임',
  sports: '스포츠',
};

const PERSPECTIVE_LABELS: Record<Perspective, string> = {
  positive: '긍정적',
  critical: '비판적',
  neutral: '중립적',
  educational: '교육적',
  motivational: '동기부여',
  analytical: '분석적',
};

const TYPE_LABELS: Record<ContentType, string> = {
  shortForm: '숏폼',
  longForm: '롱폼',
  vlog: '브이로그',
  tutorial: '튜토리얼',
  review: '리뷰',
};

export function DonutChart({ summary, type }: DonutChartProps) {
  const getChartData = () => {
    switch (type) {
      case 'topic':
        return Object.entries(summary.topic)
          .filter(([_, value]) => value > 0)
          .map(([key, value]) => ({
            name: TOPIC_LABELS[key as Topic],
            value,
            color: TOPIC_COLORS[key as Topic],
          }));
      case 'perspective':
        return Object.entries(summary.perspective)
          .filter(([_, value]) => value > 0)
          .map(([key, value]) => ({
            name: PERSPECTIVE_LABELS[key as Perspective],
            value,
            color: PERSPECTIVE_COLORS[key as Perspective],
          }));
      case 'contentType':
        return Object.entries(summary.type)
          .filter(([_, value]) => value > 0)
          .map(([key, value]) => ({
            name: TYPE_LABELS[key as ContentType],
            value,
            color: TYPE_COLORS[key as ContentType],
          }));
    }
  };

  const getTitle = () => {
    switch (type) {
      case 'topic':
        return '주제별 분포';
      case 'perspective':
        return '관점별 분포';
      case 'contentType':
        return '유형별 분포';
    }
  };

  const data = getChartData();

  // 커스텀 라벨 (10% 이상만 표시)
  const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: { cx: number; cy: number; midAngle: number; innerRadius: number; outerRadius: number; percent: number }) => {
    if (percent < 0.1) return null; // 10% 미만은 라벨 숨김

    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor={x > cx ? 'start' : 'end'}
        dominantBaseline="central"
        className="text-sm font-medium"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <div className="w-full h-full">
      <div className="mb-3 sm:mb-4">
        <h4 className="text-base sm:text-lg font-bold text-forest-green mb-1 sm:mb-2">
          {getTitle()}
        </h4>
        <p className="text-xs sm:text-sm text-deep-forest/60">
          카테고리별 비율을 확인해보세요
        </p>
      </div>

      <div 
        role="img"
        aria-label={`${getTitle()} 도넛 차트: ${data.map(d => `${d.name} ${d.value}%`).join(', ')}`}
      >
        <ResponsiveContainer 
          width="100%" 
          height={300} 
          className="sm:!h-[400px]"
        >
          <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={renderCustomLabel}
            outerRadius={90}
            innerRadius={50}
            fill="#8884d8"
            dataKey="value"
            animationBegin={0}
            animationDuration={1000}
            animationEasing="ease-out"
            className="sm:!outerRadius-[120] sm:!innerRadius-[70]"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: '#FDF6E3',
              border: '1px solid #A8D5A7',
              borderRadius: '8px',
              padding: '8px 12px',
            }}
            formatter={(value: number) => `${value}%`}
          />
          <Legend
            verticalAlign="bottom"
            height={36}
            iconType="circle"
            wrapperStyle={{
              paddingTop: '20px',
            }}
          />
        </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
