/**
 * YouTube 유틸리티 함수 테스트
 */

import { describe, it, expect } from 'vitest';
import {
  extractVideoId,
  validateYouTubeUrl,
  parseDuration,
  formatDuration,
  isShortForm,
  extractVideoIds,
  extractUrlsFromText,
} from './youtube';

describe('extractVideoId', () => {
  it('표준 URL에서 비디오 ID 추출', () => {
    expect(extractVideoId('https://www.youtube.com/watch?v=dQw4w9WgXcQ')).toBe('dQw4w9WgXcQ');
    expect(extractVideoId('https://youtube.com/watch?v=dQw4w9WgXcQ')).toBe('dQw4w9WgXcQ');
  });

  it('단축 URL에서 비디오 ID 추출', () => {
    expect(extractVideoId('https://youtu.be/dQw4w9WgXcQ')).toBe('dQw4w9WgXcQ');
  });

  it('모바일 URL에서 비디오 ID 추출', () => {
    expect(extractVideoId('https://m.youtube.com/watch?v=dQw4w9WgXcQ')).toBe('dQw4w9WgXcQ');
  });

  it('Shorts URL에서 비디오 ID 추출', () => {
    expect(extractVideoId('https://www.youtube.com/shorts/dQw4w9WgXcQ')).toBe('dQw4w9WgXcQ');
  });

  it('Embed URL에서 비디오 ID 추출', () => {
    expect(extractVideoId('https://www.youtube.com/embed/dQw4w9WgXcQ')).toBe('dQw4w9WgXcQ');
  });

  it('순수 비디오 ID 처리', () => {
    expect(extractVideoId('dQw4w9WgXcQ')).toBe('dQw4w9WgXcQ');
  });

  it('잘못된 URL은 null 반환', () => {
    expect(extractVideoId('https://www.google.com')).toBeNull();
    expect(extractVideoId('not a url')).toBeNull();
    expect(extractVideoId('')).toBeNull();
    expect(extractVideoId('https://youtube.com/watch?v=invalid')).toBeNull();
  });

  it('null과 undefined 처리', () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    expect(extractVideoId(null as any)).toBeNull();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    expect(extractVideoId(undefined as any)).toBeNull();
  });
});

describe('validateYouTubeUrl', () => {
  it('유효한 URL은 true 반환', () => {
    expect(validateYouTubeUrl('https://www.youtube.com/watch?v=dQw4w9WgXcQ')).toBe(true);
    expect(validateYouTubeUrl('https://youtu.be/dQw4w9WgXcQ')).toBe(true);
  });

  it('유효하지 않은 URL은 false 반환', () => {
    expect(validateYouTubeUrl('https://www.google.com')).toBe(false);
    expect(validateYouTubeUrl('')).toBe(false);
  });
});

describe('parseDuration', () => {
  it('PT4M13S를 253초로 변환', () => {
    expect(parseDuration('PT4M13S')).toBe(253);
  });

  it('PT1H30M를 5400초로 변환', () => {
    expect(parseDuration('PT1H30M')).toBe(5400);
  });

  it('PT45S를 45초로 변환', () => {
    expect(parseDuration('PT45S')).toBe(45);
  });

  it('PT1H를 3600초로 변환', () => {
    expect(parseDuration('PT1H')).toBe(3600);
  });

  it('PT1M를 60초로 변환', () => {
    expect(parseDuration('PT1M')).toBe(60);
  });

  it('PT1H2M3S를 3723초로 변환', () => {
    expect(parseDuration('PT1H2M3S')).toBe(3723);
  });

  it('잘못된 형식은 0 반환', () => {
    expect(parseDuration('invalid')).toBe(0);
    expect(parseDuration('')).toBe(0);
  });
});

describe('formatDuration', () => {
  it('253초를 "4:13"으로 변환', () => {
    expect(formatDuration(253)).toBe('4:13');
  });

  it('3600초를 "1:00:00"으로 변환', () => {
    expect(formatDuration(3600)).toBe('1:00:00');
  });

  it('45초를 "0:45"로 변환', () => {
    expect(formatDuration(45)).toBe('0:45');
  });

  it('0초를 "0:00"으로 변환', () => {
    expect(formatDuration(0)).toBe('0:00');
  });

  it('3723초를 "1:02:03"으로 변환', () => {
    expect(formatDuration(3723)).toBe('1:02:03');
  });
});

describe('isShortForm', () => {
  it('PT5M은 숏폼 (true)', () => {
    expect(isShortForm('PT5M')).toBe(true);
  });

  it('PT9M59S는 숏폼 (true)', () => {
    expect(isShortForm('PT9M59S')).toBe(true);
  });

  it('PT10M은 롱폼 (false)', () => {
    expect(isShortForm('PT10M')).toBe(false);
  });

  it('PT15M은 롱폼 (false)', () => {
    expect(isShortForm('PT15M')).toBe(false);
  });

  it('PT1H은 롱폼 (false)', () => {
    expect(isShortForm('PT1H')).toBe(false);
  });

  it('PT45S는 숏폼 (true)', () => {
    expect(isShortForm('PT45S')).toBe(true);
  });
});

describe('extractVideoIds', () => {
  it('유효한 URL들에서 비디오 ID 추출', () => {
    const urls = [
      'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      'https://youtu.be/jNQXAC9IVRw',
    ];
    const result = extractVideoIds(urls);
    expect(result.valid).toEqual(['dQw4w9WgXcQ', 'jNQXAC9IVRw']);
    expect(result.invalid).toEqual([]);
    expect(result.duplicates).toEqual([]);
  });

  it('중복 URL 감지', () => {
    const urls = [
      'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      'https://youtu.be/dQw4w9WgXcQ',
    ];
    const result = extractVideoIds(urls);
    expect(result.valid).toEqual(['dQw4w9WgXcQ']);
    expect(result.duplicates).toHaveLength(1);
  });

  it('유효하지 않은 URL 필터링', () => {
    const urls = [
      'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      'https://www.google.com',
      'not a url',
    ];
    const result = extractVideoIds(urls);
    expect(result.valid).toEqual(['dQw4w9WgXcQ']);
    expect(result.invalid).toHaveLength(2);
  });
});

describe('extractUrlsFromText', () => {
  it('텍스트에서 YouTube URL 추출', () => {
    const text = `
      Check out these videos:
      https://www.youtube.com/watch?v=dQw4w9WgXcQ
      https://youtu.be/jNQXAC9IVRw
      And also: https://m.youtube.com/watch?v=test1234567
    `;
    const urls = extractUrlsFromText(text);
    expect(urls).toHaveLength(3);
    expect(urls[0]).toContain('dQw4w9WgXcQ');
    expect(urls[1]).toContain('jNQXAC9IVRw');
    expect(urls[2]).toContain('test1234567');
  });

  it('YouTube URL이 없으면 빈 배열 반환', () => {
    const text = 'No YouTube URLs here!';
    const urls = extractUrlsFromText(text);
    expect(urls).toEqual([]);
  });

  it('빈 텍스트는 빈 배열 반환', () => {
    expect(extractUrlsFromText('')).toEqual([]);
  });
});
