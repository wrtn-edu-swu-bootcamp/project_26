/**
 * 입력 페이지 - YouTube URL을 입력하여 영상 목록을 관리
 */

'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/shared';
import {
  StepIndicator,
  ProgressIndicator,
  URLInputField,
  VideoListItem,
  VideoListItemSkeleton,
  BulkPasteModal,
  HelpGuide,
} from '@/components/input';
import { useAnalysisStore, useVideos } from '@/store';
import { useVideoInput } from '@/hooks';

export default function InputPage() {
  const router = useRouter();
  const videos = useVideos();
  const { removeVideo, canStartAnalysis, clearVideos } = useAnalysisStore();
  const { addFromUrl, addFromUrls, isLoading } = useVideoInput();
  
  const [isBulkModalOpen, setIsBulkModalOpen] = useState(false);
  const [pendingCount, setPendingCount] = useState(0);

  const videoCount = videos.length;
  const canStart = canStartAnalysis();

  // 단일 URL 추가
  const handleAddUrl = useCallback(async (url: string) => {
    setPendingCount(1);
    try {
      await addFromUrl(url);
    } finally {
      setPendingCount(0);
    }
  }, [addFromUrl]);

  // 일괄 URL 추가
  const handleBulkAdd = useCallback(async (urls: string[]) => {
    setPendingCount(urls.length);
    try {
      const result = await addFromUrls(urls);
      return {
        success: result.success.length,
        failed: result.failed.length,
      };
    } finally {
      setPendingCount(0);
    }
  }, [addFromUrls]);

  // 영상 삭제
  const handleRemove = useCallback((videoId: string) => {
    removeVideo(videoId);
  }, [removeVideo]);

  // 분석 시작
  const handleStartAnalysis = () => {
    if (canStart) {
      router.push('/loading');
    }
  };

  return (
    <div className="min-h-screen bg-cream-white">
      {/* 헤더 영역 */}
      <div className="bg-gradient-to-b from-forest-green/5 to-transparent">
        <div className="container-section py-8 md:py-12">
          {/* 페이지 제목 */}
          <h1 className="text-2xl md:text-3xl font-bold text-warm-black text-center mb-2">
            정보 영양소 분석 준비
          </h1>
          <p className="text-mist-gray text-center mb-8">
            최근 시청한 YouTube 영상 URL을 입력해주세요
          </p>

          {/* 단계 표시 */}
          <StepIndicator currentStep="input" className="mb-8" />

          {/* 진행률 표시 */}
          <ProgressIndicator
            current={videoCount}
            className="max-w-xl mx-auto"
          />
        </div>
      </div>

      {/* 메인 콘텐츠 */}
      <div className="container-section py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* 왼쪽: 입력 영역 */}
          <div className="flex-1 lg:w-[70%]">
            {/* URL 입력 필드 */}
            <div className="mb-6">
              <URLInputField
                onSubmit={handleAddUrl}
                isLoading={isLoading}
                disabled={videoCount >= 30}
              />
            </div>

            {/* 버튼 그룹 */}
            <div className="flex flex-wrap gap-3 mb-6">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setIsBulkModalOpen(true)}
                disabled={videoCount >= 30}
                leftIcon={<ClipboardIcon />}
              >
                여러 개 한번에 붙여넣기
              </Button>
              {videoCount > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearVideos}
                  className="text-mist-gray hover:text-red-500"
                >
                  전체 삭제
                </Button>
              )}
            </div>

            {/* 구분선 */}
            <hr className="border-soft-gray mb-6" />

            {/* 영상 목록 */}
            <div className="space-y-2 sm:space-y-3 max-h-[400px] sm:max-h-[500px] overflow-y-auto pr-1 sm:pr-2">
              {videos.length === 0 && pendingCount === 0 ? (
                <EmptyState />
              ) : (
                <>
                  {/* 로딩 중인 항목 */}
                  {Array.from({ length: pendingCount }).map((_, i) => (
                    <VideoListItemSkeleton key={`pending-${i}`} />
                  ))}
                  
                  {/* 추가된 영상 목록 */}
                  {videos.map((video, index) => (
                    <VideoListItem
                      key={video.videoId}
                      video={video}
                      index={index}
                      onRemove={handleRemove}
                    />
                  ))}
                </>
              )}
            </div>
          </div>

          {/* 오른쪽: 도움말 가이드 */}
          <div className="lg:w-[30%]">
            <HelpGuide />
          </div>
        </div>
      </div>

      {/* 하단 고정 버튼 */}
      <div 
        className="sticky bottom-0 bg-cream-white border-t border-soft-gray py-4 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]"
        style={{
          paddingBottom: 'max(1rem, env(safe-area-inset-bottom))'
        }}
      >
        <div className="container-section py-0">
          <div className="flex items-center justify-between gap-4">
            <Link href="/">
              <Button variant="secondary">
                ← 이전으로
              </Button>
            </Link>
            
            <div className="flex items-center gap-4">
              {!canStart && videoCount > 0 && (
                <span className="text-sm text-mist-gray hidden sm:block">
                  최소 10개의 영상이 필요합니다 (현재: {videoCount}개)
                </span>
              )}
              <Button
                onClick={handleStartAnalysis}
                disabled={!canStart}
                rightIcon={<ArrowIcon />}
              >
                분석 시작하기
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* 일괄 붙여넣기 모달 */}
      <BulkPasteModal
        isOpen={isBulkModalOpen}
        onClose={() => setIsBulkModalOpen(false)}
        onSubmit={handleBulkAdd}
        currentCount={videoCount}
      />
    </div>
  );
}

// 빈 상태 컴포넌트
function EmptyState() {
  return (
    <div className="text-center py-16 px-4">
      <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-soft-gray/50 flex items-center justify-center">
        <VideoIcon />
      </div>
      <h3 className="text-lg font-medium text-warm-black mb-2">
        아직 추가된 영상이 없어요
      </h3>
      <p className="text-sm text-mist-gray max-w-xs mx-auto">
        위 입력창에 YouTube URL을 붙여넣어 영상을 추가해주세요
      </p>
    </div>
  );
}

// 아이콘들
function ClipboardIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
  );
}

function VideoIcon() {
  return (
    <svg className="w-10 h-10 text-mist-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
  );
}
