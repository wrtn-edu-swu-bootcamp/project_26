/**
 * 레이더 차트 컴포넌트
 * 종합 균형도 표시 (주제/관점/유형)
 */

'use client';

import {
  Radar,
  RadarChart as RechartsRadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from 'recharts';
import type { AnalysisSummary } from '@/types';

interface RadarChartProps {
  summary: AnalysisSummary;
}

export function RadarChart({ summary }: RadarChartProps) {
  // 각 축의 균형도 계산
  const calculateTopicBalance = () => {
    const values = Object.values(summary.topic);
    const mean = values.reduce((a, b) => a + b, 0) / values.length;
    const variance = values.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / values.length;
    const stdDev = Math.sqrt(variance);
    return Math.max(0, 100 - stdDev * 3);
  };

  const calculatePerspectiveBalance = () => {
    const values = Object.values(summary.perspective);
    const mean = values.reduce((a, b) => a + b, 0) / values.length;
    const variance = values.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / values.length;
    const stdDev = Math.sqrt(variance);
    return Math.max(0, 100 - stdDev * 3);
  };

  const calculateTypeBalance = () => {
    const shortFormRatio = summary.type.shortForm;
    return 100 - Math.abs(50 - shortFormRatio);
  };

  const data = [
    {
      subject: '주제',
      value: Math.round(calculateTopicBalance()),
      fullMark: 100,
    },
    {
      subject: '관점',
      value: Math.round(calculatePerspectiveBalance()),
      fullMark: 100,
    },
    {
      subject: '유형',
      value: Math.round(calculateTypeBalance()),
      fullMark: 100,
    },
  ];

  return (
    <div className="w-full h-full">
      <div className="mb-3 sm:mb-4">
        <h4 className="text-base sm:text-lg font-bold text-forest-green mb-1 sm:mb-2">
          종합 균형도
        </h4>
        <p className="text-xs sm:text-sm text-deep-forest/60">
          세 가지 축의 균형 점수를 한눈에 확인해보세요
        </p>
      </div>

      <div 
        role="img"
        aria-label={`종합 균형도 레이더 차트: 주제 균형 ${data[0].value}점, 관점 균형 ${data[1].value}점, 유형 균형 ${data[2].value}점`}
      >
        <ResponsiveContainer 
          width="100%" 
          height={300} 
          className="sm:!h-[400px]"
        >
          <RechartsRadarChart data={data}>
          <PolarGrid stroke="#A8D5A7" strokeWidth={1} />
          <PolarAngleAxis
            dataKey="subject"
            tick={{ fill: '#1B3A1A', fontSize: 14, fontWeight: 500 }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 100]}
            tick={{ fill: '#1B3A1A99', fontSize: 12 }}
          />
          <Radar
            name="균형도"
            dataKey="value"
            stroke="#6BA96C"
            fill="#6BA96C"
            fillOpacity={0.6}
            strokeWidth={2}
            animationBegin={0}
            animationDuration={1000}
            animationEasing="ease-out"
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#FDF6E3',
              border: '1px solid #A8D5A7',
              borderRadius: '8px',
              padding: '8px 12px',
            }}
            labelStyle={{ color: '#1B3A1A', fontWeight: 600 }}
            itemStyle={{ color: '#2D5A27' }}
          />
          <Legend
            wrapperStyle={{
              paddingTop: '20px',
            }}
            iconType="circle"
          />
        </RechartsRadarChart>
        </ResponsiveContainer>
      </div>

      {/* 점수 설명 */}
      <div className="mt-3 sm:mt-4 grid grid-cols-3 gap-2 sm:gap-4 text-center">
        {data.map((item) => (
          <div key={item.subject} className="space-y-0.5 sm:space-y-1">
            <p className="text-xs sm:text-sm text-deep-forest/60">{item.subject}</p>
            <p className="text-xl sm:text-2xl font-bold text-forest-green">
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
