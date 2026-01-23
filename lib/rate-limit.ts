/**
 * Rate Limiting 유틸리티
 * IP 기반 메모리 캐시 (MVP 단계)
 */

interface RateLimitEntry {
  count: number;
  resetTime: number;
}

// 메모리 기반 rate limit 저장소
const rateLimitMap = new Map<string, RateLimitEntry>();

// 설정
const RATE_LIMIT_WINDOW = 60 * 1000; // 60초 (1분)
const MAX_REQUESTS = 10; // 분당 최대 요청 수

/**
 * Rate limit 체크
 * @param identifier - IP 주소 또는 식별자
 * @returns { success: boolean, remaining: number, resetTime: number }
 */
export function checkRateLimit(identifier: string): {
  success: boolean;
  remaining: number;
  resetTime: number;
} {
  const now = Date.now();
  const entry = rateLimitMap.get(identifier);

  // 첫 요청 또는 리셋 시간 경과
  if (!entry || now > entry.resetTime) {
    rateLimitMap.set(identifier, {
      count: 1,
      resetTime: now + RATE_LIMIT_WINDOW,
    });
    return {
      success: true,
      remaining: MAX_REQUESTS - 1,
      resetTime: now + RATE_LIMIT_WINDOW,
    };
  }

  // 제한 초과
  if (entry.count >= MAX_REQUESTS) {
    return {
      success: false,
      remaining: 0,
      resetTime: entry.resetTime,
    };
  }

  // 카운트 증가
  entry.count++;
  rateLimitMap.set(identifier, entry);

  return {
    success: true,
    remaining: MAX_REQUESTS - entry.count,
    resetTime: entry.resetTime,
  };
}

/**
 * Rate limit 초기화 (테스트용)
 */
export function resetRateLimit(identifier: string): void {
  rateLimitMap.delete(identifier);
}

/**
 * 모든 Rate limit 초기화 (테스트용)
 */
export function resetAllRateLimits(): void {
  rateLimitMap.clear();
}

/**
 * 만료된 엔트리 정리 (주기적으로 실행 권장)
 */
export function cleanupExpiredEntries(): void {
  const now = Date.now();
  for (const [key, entry] of rateLimitMap.entries()) {
    if (now > entry.resetTime) {
      rateLimitMap.delete(key);
    }
  }
}

// 5분마다 자동 정리
if (typeof window === 'undefined') {
  // 서버 사이드에서만 실행
  setInterval(cleanupExpiredEntries, 5 * 60 * 1000);
}

/**
 * NextRequest에서 IP 주소 추출
 */
export function getClientIp(request: Request): string {
  // Vercel/Next.js에서 제공하는 헤더들
  const headers = request.headers;
  
  const forwardedFor = headers.get('x-forwarded-for');
  if (forwardedFor) {
    return forwardedFor.split(',')[0].trim();
  }

  const realIp = headers.get('x-real-ip');
  if (realIp) {
    return realIp;
  }

  // fallback
  return 'unknown';
}
