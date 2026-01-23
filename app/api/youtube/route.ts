/**
 * YouTube 메타데이터 조회 API Route
 * POST /api/youtube
 */

import { NextRequest, NextResponse } from 'next/server';
import { google } from 'googleapis';
import { YouTubeRequestSchema } from '@/lib/validators';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';
import type { VideoMetadata, APIResponse } from '@/types';

// YouTube API 클라이언트 초기화
function getYouTubeClient() {
  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey) {
    throw new Error('YOUTUBE_API_KEY is not configured');
  }
  
  // 디버깅: API 키가 로드되었는지 확인 (보안을 위해 일부만 표시)
  console.log('YouTube API Key loaded:', apiKey ? `${apiKey.substring(0, 10)}...` : 'NOT FOUND');
  console.log('API Key length:', apiKey?.length || 0);
  console.log('API Key starts with:', apiKey?.substring(0, 5) || 'N/A');
  
  // API 키가 예제 값인지 확인
  if (apiKey?.includes('your_youtube_api_key_here') || apiKey?.includes('your_')) {
    console.error('WARNING: API key appears to be a placeholder value!');
  }
  
  return google.youtube({ version: 'v3', auth: apiKey });
}

export async function POST(request: NextRequest): Promise<NextResponse<APIResponse<VideoMetadata>>> {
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
    const parseResult = YouTubeRequestSchema.safeParse(body);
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

    const { videoId } = parseResult.data;
    const youtube = getYouTubeClient();

    // YouTube API 호출
    const response = await youtube.videos.list({
      part: ['snippet', 'contentDetails'],
      id: [videoId],
    });

    const items = response.data.items;
    if (!items || items.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: 'VIDEO_NOT_FOUND',
            message: '영상을 찾을 수 없습니다.',
          },
        },
        { status: 404 }
      );
    }

    const video = items[0];
    const snippet = video.snippet;
    const contentDetails = video.contentDetails;

    if (!snippet || !contentDetails) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: 'VIDEO_NOT_FOUND',
            message: '영상 정보를 가져올 수 없습니다.',
          },
        },
        { status: 404 }
      );
    }

    // 응답 데이터 구성
    const videoMetadata: VideoMetadata = {
      videoId,
      title: snippet.title || '',
      description: (snippet.description || '').slice(0, 500),
      channelTitle: snippet.channelTitle || '',
      thumbnailUrl: snippet.thumbnails?.high?.url || snippet.thumbnails?.default?.url || '',
      duration: contentDetails.duration || 'PT0S',
      categoryId: parseInt(snippet.categoryId || '0', 10),
      tags: snippet.tags?.slice(0, 20) || [],
      publishedAt: snippet.publishedAt || new Date().toISOString(),
    };

    return NextResponse.json({
      success: true,
      data: videoMetadata,
    });

  } catch (error) {
    console.error('YouTube API error:', error);
    
    // Google API 에러 상세 정보 추출
    let errorMessage = '영상 정보를 가져오는 중 오류가 발생했습니다.';
    let errorCode = 'YOUTUBE_API_ERROR';
    
    if (error && typeof error === 'object' && 'response' in error) {
      const apiError = error as any;
      if (apiError.response?.data?.error) {
        const googleError = apiError.response.data.error;
        errorMessage = googleError.message || errorMessage;
        errorCode = googleError.code ? `YOUTUBE_API_${googleError.code}` : errorCode;
        
        // 상세 에러 정보 로깅
        console.error('Google API Error Details:', {
          code: googleError.code,
          message: googleError.message,
          errors: googleError.errors,
        });
      }
    }
    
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

    // API 키 관련 에러 처리
    if (error instanceof Error && (
      error.message.includes('API key not valid') ||
      error.message.includes('API key') ||
      errorCode.includes('400')
    )) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: 'INVALID_API_KEY',
            message: 'YouTube API 키가 유효하지 않습니다. Google Cloud Console에서 API 키와 YouTube Data API v3 활성화를 확인해주세요.',
          },
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: {
          code: errorCode,
          message: errorMessage,
        },
      },
      { status: 503 }
    );
  }
}
