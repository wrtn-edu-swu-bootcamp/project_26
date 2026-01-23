/**
 * YouTube 메타데이터 일괄 조회 API Route
 * POST /api/youtube/batch
 */

import { NextRequest, NextResponse } from 'next/server';
import { google } from 'googleapis';
import { YouTubeBatchRequestSchema } from '@/lib/validators';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';
import type { VideoMetadata, APIResponse, YouTubeBatchSuccessData } from '@/types';

// YouTube API 클라이언트 초기화
function getYouTubeClient() {
  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey) {
    throw new Error('YOUTUBE_API_KEY is not configured');
  }
  return google.youtube({ version: 'v3', auth: apiKey });
}

export async function POST(
  request: NextRequest
): Promise<NextResponse<APIResponse<YouTubeBatchSuccessData>>> {
  try {
    // Rate limiting 체크
    const clientIp = getClientIp(request);
    const rateLimitResult = checkRateLimit(clientIp);
    
    if (!rateLimitResult.success) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: 'RATE_LIMIT_EXCEEDED',
            message: '요청 한도를 초과했습니다. 잠시 후 다시 시도해주세요.',
          },
        },
        { 
          status: 429,
          headers: {
            'X-RateLimit-Limit': '10',
            'X-RateLimit-Remaining': '0',
            'X-RateLimit-Reset': new Date(rateLimitResult.resetTime).toISOString(),
          },
        }
      );
    }

    // 요청 본문 파싱
    const body = await request.json();
    
    // 입력 검증
    const parseResult = YouTubeBatchRequestSchema.safeParse(body);
    if (!parseResult.success) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: '유효하지 않은 요청입니다.',
            details: parseResult.error.errors,
          },
        },
        { status: 400 }
      );
    }

    const { videoIds } = parseResult.data;
    const youtube = getYouTubeClient();

    // YouTube API는 한 번에 최대 50개까지 조회 가능
    const videos: VideoMetadata[] = [];
    const failed: Array<{ videoId: string; error: string }> = [];

    // 50개씩 배치 처리
    for (let i = 0; i < videoIds.length; i += 50) {
      const batchIds = videoIds.slice(i, i + 50);
      
      try {
        const response = await youtube.videos.list({
          part: ['snippet', 'contentDetails'],
          id: batchIds,
        });

        const items = response.data.items || [];
        const foundIds = new Set(items.map((item) => item.id));

        // 찾은 영상 처리
        for (const video of items) {
          const snippet = video.snippet;
          const contentDetails = video.contentDetails;

          if (snippet && contentDetails && video.id) {
            videos.push({
              videoId: video.id,
              title: snippet.title || '',
              description: (snippet.description || '').slice(0, 500),
              channelTitle: snippet.channelTitle || '',
              thumbnailUrl: snippet.thumbnails?.high?.url || snippet.thumbnails?.default?.url || '',
              duration: contentDetails.duration || 'PT0S',
              categoryId: parseInt(snippet.categoryId || '0', 10),
              tags: snippet.tags?.slice(0, 20) || [],
              publishedAt: snippet.publishedAt || new Date().toISOString(),
            });
          }
        }

        // 찾지 못한 영상 기록
        for (const videoId of batchIds) {
          if (!foundIds.has(videoId)) {
            failed.push({ videoId, error: '영상을 찾을 수 없습니다.' });
          }
        }
      } catch {
        // 배치 실패 시 해당 배치의 모든 영상을 실패로 처리
        for (const videoId of batchIds) {
          failed.push({ videoId, error: 'API 호출 실패' });
        }
      }
    }

    return NextResponse.json({
      success: true,
      data: {
        videos,
        failed,
      },
    });

  } catch (error) {
    console.error('YouTube Batch API error:', error);
    
    // API 할당량 초과 에러 처리
    if (error instanceof Error && error.message.includes('quota')) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: 'API_QUOTA_EXCEEDED',
            message: 'API 할당량이 초과되었습니다. 잠시 후 다시 시도해주세요.',
          },
        },
        { status: 429 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: {
          code: 'YOUTUBE_API_ERROR',
          message: '영상 정보를 가져오는 중 오류가 발생했습니다.',
        },
      },
      { status: 503 }
    );
  }
}
