'use client';

/**
 * 결과 페이지
 * Phase 7: 분석 결과 시각화 및 게이미피케이션
 */

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { useAnalysisResult } from '@/store';
import { Button } from '@/components/shared';
import {
  GamificationCard,
  NutritionTable,
  InsightCard,
  KeywordSuggestions,
  VideoDetailList,
} from '@/components/result';
import { ShareButton, ShareModal } from '@/components/result/Share';

// 차트 컴포넌트는 동적 import (SSR 이슈 방지)
const RadarChart = dynamic(
  () => import('@/components/result/Charts').then(mod => ({ default: mod.RadarChart })),
  { ssr: false, loading: () => <ChartLoading /> }
);

const DonutChart = dynamic(
  () => import('@/components/result/Charts').then(mod => ({ default: mod.DonutChart })),
  { ssr: false, loading: () => <ChartLoading /> }
);

const BarChart = dynamic(
  () => import('@/components/result/Charts').then(mod => ({ default: mod.BarChart })),
  { ssr: false, loading: () => <ChartLoading /> }
);

function ChartLoading() {
  return (
    <div className="flex items-center justify-center h-[400px]">
      <div className="text-center">
        <div className="animate-spin-slow text-4xl mb-2">🌿</div>
        <p className="text-sm text-deep-forest/50">차트 로딩 중...</p>
      </div>
    </div>
  );
}

export default function ResultPage() {
  const router = useRouter();
  const analysisResult = useAnalysisResult();
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  // analysisResult 없으면 입력 페이지로 리다이렉트
  useEffect(() => {
    if (!analysisResult) {
      router.push('/input');
    }
  }, [analysisResult, router]);

  // 결과가 없으면 로딩 표시
  if (!analysisResult) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream-white">
        <div className="text-center">
          <div className="animate-spin-slow text-6xl mb-4">🌿</div>
          <p className="text-forest-green text-lg">분석 결과를 불러오는 중...</p>
        </div>
      </div>
    );
  }

  const { gamification, summary, insights, videos } = analysisResult;

  return (
    <div className="min-h-screen bg-cream-white">
      {/* 헤더 */}
      <header className="bg-white border-b border-leaf-green/20 sticky top-0 z-40 shadow-sm">
        <div className="container mx-auto px-4 py-3 sm:py-4 flex items-center justify-between">
          <h1 className="text-xl sm:text-2xl font-bold text-forest-green">YT Balance</h1>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.push('/')}
              className="text-xs sm:text-sm px-3 sm:px-4"
            >
              처음으로
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => setIsShareModalOpen(true)}
              className="hidden md:flex text-xs sm:text-sm"
            >
              공유하기
            </Button>
          </div>
        </div>
      </header>

      {/* 메인 컨텐츠 */}
      <main className="container mx-auto px-4 py-6 sm:py-8 md:py-12 space-y-10 sm:space-y-12 md:space-y-16">
        {/* 타이틀 섹션 */}
        <section className="text-center space-y-3 sm:space-y-4 animate-fade-in">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-forest-green px-4">
            분석 완료! 🎉
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-deep-forest/70 px-4">
            당신의 YouTube 시청 습관을 분석했어요
          </p>
        </section>

        {/* 게이미피케이션 섹션 */}
        <section id="gamification" className="animate-slide-up">
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-forest-green mb-5 sm:mb-6 text-center">
            당신의 시청 성향
          </h3>
          <GamificationCard gamification={gamification} />
        </section>

        {/* 차트 섹션 */}
        <section id="charts" className="animate-slide-up space-y-6 sm:space-y-8">
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-forest-green mb-5 sm:mb-6 text-center">
            시각화 분석
          </h3>
          
          {/* 레이더 차트 */}
          <div className="bg-white rounded-xl sm:rounded-2xl shadow-soft p-4 sm:p-6 md:p-8 border border-leaf-green/20">
            <RadarChart summary={summary} />
          </div>

          {/* 도넛 차트 3개 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-soft p-4 sm:p-6 border border-leaf-green/20">
              <DonutChart summary={summary} type="topic" />
            </div>
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-soft p-4 sm:p-6 border border-leaf-green/20">
              <DonutChart summary={summary} type="perspective" />
            </div>
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-soft p-4 sm:p-6 border border-leaf-green/20">
              <DonutChart summary={summary} type="contentType" />
            </div>
          </div>

          {/* 막대 차트 */}
          <div className="bg-white rounded-xl sm:rounded-2xl shadow-soft p-4 sm:p-6 md:p-8 border border-leaf-green/20">
            <BarChart videos={videos} />
          </div>
        </section>

        {/* 정보 영양소 표 */}
        <section id="nutrition" className="animate-slide-up">
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-forest-green mb-5 sm:mb-6 text-center">
            정보 영양소 성분표
          </h3>
          <NutritionTable summary={summary} />
        </section>

        {/* 인사이트 섹션 */}
        <section id="insights" className="animate-slide-up">
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-forest-green mb-5 sm:mb-6 text-center">
            맞춤 인사이트
          </h3>
          <InsightCard insights={insights} />
        </section>

        {/* 키워드 추천 섹션 */}
        <section id="keywords" className="animate-slide-up">
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-forest-green mb-5 sm:mb-6 text-center">
            추천 키워드
          </h3>
          <KeywordSuggestions summary={summary} />
        </section>

        {/* 영상 상세 목록 섹션 */}
        <section id="video-details" className="animate-slide-up">
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-forest-green mb-5 sm:mb-6 text-center">
            영상별 분석 결과
          </h3>
          <VideoDetailList videos={videos} />
        </section>

        {/* 하단 CTA */}
        <section className="text-center space-y-3 sm:space-y-4 py-6 sm:py-8">
          <p className="text-sm sm:text-base text-deep-forest/70 px-4">
            더 균형잡힌 시청 습관을 만들어보세요!
          </p>
          <Button
            variant="primary"
            size="lg"
            onClick={() => router.push('/input')}
            className="w-full sm:w-auto max-w-xs sm:max-w-none"
          >
            다시 분석하기
          </Button>
        </section>
      </main>

      {/* 공유 버튼 (모바일) */}
      <div className="md:hidden">
        <ShareButton onClick={() => setIsShareModalOpen(true)} />
      </div>

      {/* 공유 모달 */}
      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        gamification={gamification}
      />
    </div>
  );
}
