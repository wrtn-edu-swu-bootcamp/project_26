/**
 * Gemini 분석 API Route
 * POST /api/analyze
 */

import { NextRequest, NextResponse } from 'next/server';
import { AnalyzeRequestSchema } from '@/lib/validators';
import { generateFullAnalysis } from '@/lib/gemini';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';
import type { AnalysisResult, APIResponse } from '@/types';

export async function POST(
  request: NextRequest
): Promise<NextResponse<APIResponse<AnalysisResult>>> {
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
    const parseResult = AnalyzeRequestSchema.safeParse(body);
    if (!parseResult.success) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: '유효하지 않은 요청입니다. 최소 10개의 영상이 필요합니다.',
            details: parseResult.error.errors,
          },
        },
        { status: 400 }
      );
    }

    const { videos } = parseResult.data;

    // Gemini 분석 실행
    const analysisResult = await generateFullAnalysis(videos);

    return NextResponse.json({
      success: true,
      data: analysisResult,
    });

  } catch (error) {
    console.error('Analyze API error:', error);
    
    // Gemini API 에러 처리
    if (error instanceof Error) {
      // 할당량 초과 에러
      if (error.message.includes('quota') || error.message.includes('rate') || error.message.includes('할당량')) {
        return NextResponse.json(
          {
            success: false,
            error: {
              code: 'API_QUOTA_EXCEEDED',
              message: error.message || 'API 할당량이 초과되었습니다. 잠시 후 다시 시도해주세요.',
            },
          },
          { status: 429 }
        );
      }

      // API 키 에러
      if (error.message.includes('API key') || error.message.includes('authentication') || error.message.includes('GEMINI_API_KEY')) {
        return NextResponse.json(
          {
            success: false,
            error: {
              code: 'INVALID_API_KEY',
              message: error.message || 'Gemini API 키가 유효하지 않습니다.',
            },
          },
          { status: 401 }
        );
      }

      // 타임아웃 에러
      if (error.message.includes('timeout')) {
        return NextResponse.json(
          {
            success: false,
            error: {
              code: 'GEMINI_API_TIMEOUT',
              message: '분석 시간이 초과되었습니다. 다시 시도해주세요.',
            },
          },
          { status: 504 }
        );
      }

      // 기타 Gemini API 에러 - 에러 메시지 그대로 전달
      if (error.message.includes('Gemini') || error.message.includes('영상 분석')) {
        return NextResponse.json(
          {
            success: false,
            error: {
              code: 'GEMINI_API_ERROR',
              message: error.message,
            },
          },
          { status: 503 }
        );
      }
    }

    return NextResponse.json(
      {
        success: false,
        error: {
          code: 'GEMINI_API_ERROR',
          message: '분석 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.',
        },
      },
      { status: 503 }
    );
  }
}
