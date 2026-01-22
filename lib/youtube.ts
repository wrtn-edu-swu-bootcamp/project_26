/**
 * YouTube URL 파싱 및 API 관련 유틸리티
 */

/**
 * YouTube URL에서 비디오 ID 추출
 * 지원 형식:
 * - https://youtube.com/watch?v=VIDEO_ID
 * - https://www.youtube.com/watch?v=VIDEO_ID
 * - https://youtu.be/VIDEO_ID
 * - https://m.youtube.com/watch?v=VIDEO_ID
 * - https://youtube.com/shorts/VIDEO_ID
 */
export function extractVideoId(url: string): string | null {
  if (!url || typeof url !== 'string') return null;

  const trimmedUrl = url.trim();

  const patterns = [
    // youtube.com/watch?v=VIDEO_ID
    /(?:youtube\.com\/watch\?v=)([a-zA-Z0-9_-]{11})/,
    // youtu.be/VIDEO_ID
    /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    // m.youtube.com/watch?v=VIDEO_ID
    /(?:m\.youtube\.com\/watch\?v=)([a-zA-Z0-9_-]{11})/,
    // youtube.com/shorts/VIDEO_ID
    /(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
    // youtube.com/embed/VIDEO_ID
    /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
    // youtube.com/v/VIDEO_ID
    /(?:youtube\.com\/v\/)([a-zA-Z0-9_-]{11})/,
  ];

  for (const pattern of patterns) {
    const match = trimmedUrl.match(pattern);
    if (match) return match[1];
  }

  // 순수 비디오 ID인 경우 (11자리 영문숫자)
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmedUrl)) {
    return trimmedUrl;
  }

  return null;
}

/**
 * YouTube URL 유효성 검증
 */
export function validateYouTubeUrl(url: string): boolean {
  return extractVideoId(url) !== null;
}

/**
 * 여러 URL에서 비디오 ID 일괄 추출
 * 중복 및 유효하지 않은 URL 자동 필터링
 */
export function extractVideoIds(urls: string[]): {
  valid: string[];
  invalid: string[];
  duplicates: string[];
} {
  const valid: string[] = [];
  const invalid: string[] = [];
  const duplicates: string[] = [];
  const seen = new Set<string>();

  for (const url of urls) {
    const videoId = extractVideoId(url);
    
    if (!videoId) {
      invalid.push(url);
      continue;
    }

    if (seen.has(videoId)) {
      duplicates.push(url);
      continue;
    }

    seen.add(videoId);
    valid.push(videoId);
  }

  return { valid, invalid, duplicates };
}

/**
 * ISO 8601 형식의 재생시간을 초 단위로 변환
 * PT4M13S -> 253
 */
export function parseDuration(isoDuration: string): number {
  const match = isoDuration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return 0;

  const hours = parseInt(match[1] || '0', 10);
  const minutes = parseInt(match[2] || '0', 10);
  const seconds = parseInt(match[3] || '0', 10);

  return hours * 3600 + minutes * 60 + seconds;
}

/**
 * 초를 "4:13" 형식의 재생시간 문자열로 변환
 */
export function formatDuration(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  return `${minutes}:${secs.toString().padStart(2, '0')}`;
}

/**
 * ISO 8601 재생시간을 포맷된 문자열로 변환
 */
export function formatIsoDuration(isoDuration: string): string {
  return formatDuration(parseDuration(isoDuration));
}

/**
 * 콘텐츠 유형 판별 (숏폼 vs 롱폼)
 * 10분 미만 = 숏폼, 10분 이상 = 롱폼
 */
export function isShortForm(isoDuration: string): boolean {
  const seconds = parseDuration(isoDuration);
  return seconds < 600; // 10분 = 600초
}

/**
 * YouTube 썸네일 URL 생성
 */
export function getThumbnailUrl(
  videoId: string, 
  quality: 'default' | 'medium' | 'high' | 'standard' | 'maxres' = 'high'
): string {
  const qualityMap = {
    default: 'default',
    medium: 'mqdefault',
    high: 'hqdefault',
    standard: 'sddefault',
    maxres: 'maxresdefault',
  };
  return `https://i.ytimg.com/vi/${videoId}/${qualityMap[quality]}.jpg`;
}

/**
 * YouTube 영상 URL 생성
 */
export function getVideoUrl(videoId: string): string {
  return `https://www.youtube.com/watch?v=${videoId}`;
}

/**
 * YouTube 검색 URL 생성
 */
export function getSearchUrl(keyword: string): string {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(keyword)}`;
}

/**
 * 텍스트에서 여러 YouTube URL 추출
 */
export function extractUrlsFromText(text: string): string[] {
  const urlPattern = /https?:\/\/(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/|m\.youtube\.com\/watch\?v=|youtube\.com\/shorts\/)[a-zA-Z0-9_-]+/g;
  return text.match(urlPattern) || [];
}
