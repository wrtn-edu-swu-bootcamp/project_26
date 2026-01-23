/**
 * 영상 목록 아이템 컴포넌트
 */

'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';
import { formatIsoDuration } from '@/lib/youtube';
import type { VideoMetadata } from '@/types';

interface VideoListItemProps {
  video: VideoMetadata;
  index: number;
  onRemove: (videoId: string) => void;
  isLoading?: boolean;
  className?: string;
}

export function VideoListItem({
  video,
  index,
  onRemove,
  isLoading = false,
  className,
}: VideoListItemProps) {
  const duration = formatIsoDuration(video.duration);

  return (
    <div
      className={cn(
        'flex items-center gap-3 sm:gap-4 p-2.5 sm:p-3 bg-cream-white rounded-xl border border-soft-gray',
        'hover:border-forest-green/30 hover:shadow-sm transition-all duration-200',
        isLoading && 'opacity-60',
        className
      )}
    >
      {/* 번호 */}
      <span className="text-sm font-medium text-mist-gray w-6 text-center shrink-0">
        {index + 1}
      </span>

      {/* 썸네일 */}
      <div className="relative w-20 sm:w-[120px] h-[45px] sm:h-[68px] rounded-lg overflow-hidden bg-soft-gray shrink-0">
        <Image
          src={video.thumbnailUrl}
          alt={video.title}
          fill
          sizes="(max-width: 640px) 80px, 120px"
          className="object-cover"
        />
        {/* 재생시간 */}
        <span className="absolute bottom-1 right-1 px-1.5 py-0.5 bg-warm-black/80 text-cream-white text-xs rounded">
          {duration}
        </span>
      </div>

      {/* 정보 */}
      <div className="flex-1 min-w-0">
        <h3 className="text-xs sm:text-sm font-medium text-warm-black line-clamp-1 sm:line-clamp-2 leading-snug">
          {video.title}
        </h3>
        <p className="text-xs text-mist-gray mt-0.5 sm:mt-1 truncate">
          {video.channelTitle}
        </p>
      </div>

      {/* 삭제 버튼 */}
      <button
        onClick={() => onRemove(video.videoId)}
        disabled={isLoading}
        className={cn(
          'p-2.5 text-mist-gray hover:text-red-500 hover:bg-red-50 rounded-lg',
          'transition-colors shrink-0 min-w-[44px] min-h-[44px]',
          'focus:outline-none focus:ring-2 focus:ring-red-500/20',
          'flex items-center justify-center',
          isLoading && 'cursor-not-allowed'
        )}
        aria-label={`${video.title} 삭제`}
      >
        <TrashIcon />
      </button>
    </div>
  );
}

// 로딩 스켈레톤
export function VideoListItemSkeleton() {
  return (
    <div className="flex items-center gap-4 p-3 bg-cream-white rounded-xl border border-soft-gray animate-pulse">
      {/* 번호 */}
      <div className="w-6 h-4 bg-soft-gray rounded shrink-0" />

      {/* 썸네일 */}
      <div className="w-[120px] h-[68px] rounded-lg bg-soft-gray shrink-0" />

      {/* 정보 */}
      <div className="flex-1 min-w-0">
        <div className="h-4 bg-soft-gray rounded w-3/4 mb-2" />
        <div className="h-3 bg-soft-gray rounded w-1/2" />
      </div>

      {/* 삭제 버튼 자리 */}
      <div className="w-10 h-10 rounded-lg bg-soft-gray shrink-0" />
    </div>
  );
}

function TrashIcon() {
  return (
    <svg
      className="w-5 h-5"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
      />
    </svg>
  );
}
