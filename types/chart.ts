/**
 * 차트 관련 타입 정의
 */

// 레이더 차트 데이터
export interface RadarChartData {
  axis: string;
  value: number;
  fullMark: number;
}

// 도넛 차트 데이터
export interface DonutChartData {
  name: string;
  value: number;
  color: string;
  label: string;
}

// 막대 차트 데이터
export interface BarChartData {
  name: string;
  value: number;
  color: string;
}

// 차트 색상 팔레트
export const CHART_COLORS = {
  // 주제별 색상
  topic: {
    entertainment: '#F4A460', // sunset-orange
    knowledge: '#87CEEB',     // sky-blue
    selfDevelopment: '#6BA96C', // forest-green
    news: '#9B9B8F',          // mist-gray
    lifestyle: '#D4A574',     // earth-brown
    music: '#E8B4E8',         // light-purple
    gaming: '#FF7F7F',        // coral
    sports: '#90EE90',        // light-green
  },
  // 관점별 색상
  perspective: {
    positive: '#A8D5A7',      // leaf-green
    critical: '#FF7043',      // deep-orange
    neutral: '#87CEEB',       // sky-blue
    educational: '#6BA96C',   // forest-green
    motivational: '#F4E5C2',  // cream-yellow
    analytical: '#9B9B8F',    // mist-gray
  },
  // 유형별 색상
  type: {
    shortForm: '#F4A460',     // sunset-orange
    longForm: '#6BA96C',      // forest-green
    vlog: '#87CEEB',          // sky-blue
    tutorial: '#D4A574',      // earth-brown
    review: '#A8D5A7',        // leaf-green
  },
} as const;

// 차트 기본 옵션
export interface ChartConfig {
  width?: number | string;
  height?: number;
  margin?: {
    top: number;
    right: number;
    bottom: number;
    left: number;
  };
  animationDuration?: number;
}

// 차트 공통 props
export interface BaseChartProps {
  className?: string;
  config?: ChartConfig;
}

// 레이더 차트 props
export interface RadarChartProps extends BaseChartProps {
  data: RadarChartData[];
  fillColor?: string;
  strokeColor?: string;
}

// 도넛 차트 props
export interface DonutChartProps extends BaseChartProps {
  data: DonutChartData[];
  innerRadius?: number;
  outerRadius?: number;
  showLabel?: boolean;
}

// 막대 차트 props
export interface BarChartProps extends BaseChartProps {
  data: BarChartData[];
  orientation?: 'horizontal' | 'vertical';
}
