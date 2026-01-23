/**
 * 영상 상세 목록 컴포넌트
 * 30개 영상의 분류 결과 표시
 */

import { useState } from 'react';
import type { VideoAnalysis, Topic, Perspective, ContentType } from '@/types';
import { Badge } from '@/components/shared';
import Image from 'next/image';

interface VideoDetailListProps {
  videos: VideoAnalysis[];
}

export function VideoDetailList({ videos }: VideoDetailListProps) {
  const [expandedVideos, setExpandedVideos] = useState<Set<string>>(new Set());

  const toggleExpand = (videoId: string) => {
    setExpandedVideos(prev => {
      const newSet = new Set(prev);
      if (newSet.has(videoId)) {
        newSet.delete(videoId);
      } else {
        newSet.add(videoId);
      }
      return newSet;
    });
  };

  // 카테고리별 한글 이름
  const topicLabels: Record<Topic, string> = {
    entertainment: '엔터',
    knowledge: '지식',
    selfDevelopment: '자기계발',
    news: '뉴스',
    lifestyle: '라이프',
    music: '음악',
    gaming: '게임',
    sports: '스포츠',
  };

  const perspectiveLabels: Record<Perspective, string> = {
    positive: '긍정',
    critical: '비판',
    neutral: '중립',
    educational: '교육',
    motivational: '동기',
    analytical: '분석',
  };

  const typeLabels: Record<ContentType, string> = {
    shortForm: '숏폼',
    longForm: '롱폼',
    vlog: '브이로그',
    tutorial: '튜토리얼',
    review: '리뷰',
  };

  // 배지 색상 매핑
  const topicColors: Record<Topic, 'primary' | 'success' | 'warning' | 'danger' | 'info'> = {
    entertainment: 'danger',
    knowledge: 'primary',
    selfDevelopment: 'success',
    news: 'warning',
    lifestyle: 'info',
    music: 'info',
    gaming: 'primary',
    sports: 'danger',
  };

  return (
    <div className="bg-white rounded-xl sm:rounded-2xl shadow-soft p-4 sm:p-6 md:p-8 border border-leaf-green/20">
      <div className="space-y-5 sm:space-y-6">
        {/* 제목 */}
        <div className="text-center">
          <h3 className="text-xl sm:text-2xl font-bold text-forest-green mb-2">
            영상별 분석 결과
          </h3>
          <p className="text-xs sm:text-sm text-deep-forest/60">
            각 영상이 어떻게 분류되었는지 확인해보세요
          </p>
        </div>

        {/* 영상 목록 */}
        <div className="space-y-2 sm:space-y-3">
          {videos.map((video, index) => {
            const isExpanded = expandedVideos.has(video.videoId);
            
            return (
              <div
                key={video.videoId}
                className="border border-leaf-green/20 rounded-lg sm:rounded-xl overflow-hidden hover:shadow-md transition-shadow duration-300"
              >
                <button
                  className="w-full p-3 sm:p-4 text-left hover:bg-leaf-green/5 transition-colors min-h-[80px]"
                  onClick={() => toggleExpand(video.videoId)}
                  aria-expanded={isExpanded}
                  aria-label={`${video.title} 상세 정보 ${isExpanded ? '닫기' : '열기'}`}
                >
                  <div className="flex items-start gap-2 sm:gap-4">
                    {/* 번호 */}
                    <div className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-forest-green text-white flex items-center justify-center text-xs sm:text-sm font-bold">
                      {index + 1}
                    </div>

                    {/* 썸네일 */}
                    <div className="flex-shrink-0 w-20 sm:w-32 h-12 sm:h-18 bg-deep-forest/10 rounded-lg overflow-hidden relative">
                      {video.thumbnailUrl ? (
                        <Image
                          src={video.thumbnailUrl}
                          alt={video.title}
                          fill
                          sizes="(max-width: 640px) 80px, 128px"
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-deep-forest/30">
                          🎬
                        </div>
                      )}
                    </div>

                    {/* 정보 */}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm sm:text-base font-medium text-deep-forest/90 mb-1 sm:mb-2 line-clamp-1 sm:line-clamp-2">
                        {video.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-deep-forest/60 mb-2 sm:mb-3 truncate">
                        {video.channelTitle}
                      </p>

                      {/* 태그 */}
                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        <Badge variant={topicColors[video.topic]} size="sm">
                          {topicLabels[video.topic]}
                        </Badge>
                        <Badge variant="info" size="sm">
                          {perspectiveLabels[video.perspective]}
                        </Badge>
                        <Badge variant="success" size="sm">
                          {typeLabels[video.type]}
                        </Badge>
                      </div>
                    </div>

                    {/* 확장 아이콘 */}
                    <div className="flex-shrink-0 text-forest-green transition-transform duration-300 text-sm sm:text-base">
                      {isExpanded ? '▲' : '▼'}
                    </div>
                  </div>
                </button>

                {/* 확장 영역 */}
                {isExpanded && (
                  <div className="px-3 sm:px-4 pb-3 sm:pb-4 pt-2 bg-cream-white/50 border-t border-leaf-green/20 space-y-2 sm:space-y-3 animate-slide-up">
                    {/* 설명 */}
                    {video.description && (
                      <div>
                        <p className="text-xs font-medium text-forest-green mb-1">설명</p>
                        <p className="text-xs sm:text-sm text-deep-forest/70 line-clamp-2 sm:line-clamp-3">
                          {video.description}
                        </p>
                      </div>
                    )}

                    {/* 추가 정보 */}
                    <div className="grid grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-sm">
                      <div>
                        <p className="text-xs text-deep-forest/50 mb-1">재생 시간</p>
                        <p className="text-deep-forest/80 font-medium">{video.duration}</p>
                      </div>
                      <div>
                        <p className="text-xs text-deep-forest/50 mb-1">카테고리</p>
                        <p className="text-deep-forest/80 font-medium">
                          {video.categoryId ? `ID: ${video.categoryId}` : '미분류'}
                        </p>
                      </div>
                    </div>

                    {/* 태그 (있는 경우) */}
                    {video.tags && video.tags.length > 0 && (
                      <div>
                        <p className="text-xs font-medium text-forest-green mb-2">태그</p>
                        <div className="flex flex-wrap gap-2">
                          {video.tags.slice(0, 5).map((tag, i) => (
                            <span
                              key={i}
                              className="text-xs px-2 py-1 bg-deep-forest/5 text-deep-forest/70 rounded"
                            >
                              #{tag}
                            </span>
                          ))}
                          {video.tags.length > 5 && (
                            <span className="text-xs px-2 py-1 text-deep-forest/50">
                              +{video.tags.length - 5}
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    {/* YouTube 링크 */}
                    <a
                      href={`https://www.youtube.com/watch?v=${video.videoId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs sm:text-sm text-forest-green hover:text-leaf-green transition-colors py-2 min-h-[44px]"
                    >
                      <span>YouTube에서 보기</span>
                      <span>→</span>
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* 하단 통계 */}
        <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-leaf-green/10 rounded-lg sm:rounded-xl text-center">
          <p className="text-xs sm:text-sm text-forest-green font-medium">
            총 {videos.length}개 영상 분석 완료
          </p>
        </div>
      </div>
    </div>
  );
}
