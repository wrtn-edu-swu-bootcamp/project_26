/**
 * Rate Limiting 유틸리티 테스트
 */

import { describe, it, expect, beforeEach } from 'vitest';
import {
  checkRateLimit,
  resetRateLimit,
  resetAllRateLimits,
} from './rate-limit';

describe('checkRateLimit', () => {
  beforeEach(() => {
    // 각 테스트 전에 초기화
    resetAllRateLimits();
  });

  it('첫 요청은 성공', () => {
    const result = checkRateLimit('test-ip');
    expect(result.success).toBe(true);
    expect(result.remaining).toBe(9);
  });

  it('10회 요청까지 허용', () => {
    for (let i = 0; i < 10; i++) {
      const result = checkRateLimit('test-ip');
      expect(result.success).toBe(true);
      expect(result.remaining).toBe(9 - i);
    }
  });

  it('11번째 요청은 실패', () => {
    // 10회 요청
    for (let i = 0; i < 10; i++) {
      checkRateLimit('test-ip');
    }
    
    // 11번째 요청
    const result = checkRateLimit('test-ip');
    expect(result.success).toBe(false);
    expect(result.remaining).toBe(0);
  });

  it('다른 IP는 독립적으로 관리', () => {
    // IP1에서 10회 요청
    for (let i = 0; i < 10; i++) {
      checkRateLimit('ip-1');
    }
    
    // IP1은 제한
    expect(checkRateLimit('ip-1').success).toBe(false);
    
    // IP2는 정상
    expect(checkRateLimit('ip-2').success).toBe(true);
  });

  it('초기화 후 다시 요청 가능', () => {
    // 10회 요청
    for (let i = 0; i < 10; i++) {
      checkRateLimit('test-ip');
    }
    
    // 제한 확인
    expect(checkRateLimit('test-ip').success).toBe(false);
    
    // 초기화
    resetRateLimit('test-ip');
    
    // 다시 요청 가능
    expect(checkRateLimit('test-ip').success).toBe(true);
  });

  it('resetTime이 올바르게 설정됨', () => {
    const before = Date.now();
    const result = checkRateLimit('test-ip');
    const after = Date.now();
    
    // resetTime은 현재 + 60초
    expect(result.resetTime).toBeGreaterThanOrEqual(before + 59000);
    expect(result.resetTime).toBeLessThanOrEqual(after + 61000);
  });
});
