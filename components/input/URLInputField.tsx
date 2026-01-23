/**
 * YouTube URL 입력 필드 컴포넌트
 */

'use client';

import { useState, useCallback, type KeyboardEvent, type ChangeEvent } from 'react';
import { cn } from '@/lib/utils';
import { validateYouTubeUrl } from '@/lib/youtube';
import { Button } from '@/components/shared';

interface URLInputFieldProps {
  onSubmit: (url: string) => Promise<void>;
  isLoading?: boolean;
  disabled?: boolean;
  className?: string;
}

export function URLInputField({
  onSubmit,
  isLoading = false,
  disabled = false,
  className,
}: URLInputFieldProps) {
  const [url, setUrl] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isValidating, setIsValidating] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setUrl(value);
    
    // 에러 초기화
    if (error) {
      setError(null);
    }
  };

  const handleSubmit = useCallback(async () => {
    const trimmedUrl = url.trim();
    
    if (!trimmedUrl) {
      setError('URL을 입력해주세요');
      return;
    }

    // URL 형식 검증
    if (!validateYouTubeUrl(trimmedUrl)) {
      setError('유효한 YouTube URL을 입력해주세요');
      return;
    }

    setIsValidating(true);
    setError(null);

    try {
      await onSubmit(trimmedUrl);
      setUrl(''); // 성공 시 입력 필드 초기화
    } catch {
      // onSubmit에서 에러 처리됨 (toast 등)
    } finally {
      setIsValidating(false);
    }
  }, [url, onSubmit]);

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const isSubmitting = isLoading || isValidating;
  const isDisabled = disabled || isSubmitting;

  return (
    <div className={cn('w-full', className)}>
      <div className="flex gap-2 sm:gap-3">
        <div className="flex-1 relative">
          <div className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-mist-gray">
            <LinkIcon />
          </div>
          <input
            type="url"
            value={url}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder="YouTube URL을 붙여넣어주세요"
            disabled={isDisabled}
            className={cn(
              'input-field pl-10 sm:pl-12 pr-4 text-sm sm:text-base h-12 sm:h-[52px]',
              error && 'border-red-500 focus:border-red-500',
              isDisabled && 'opacity-60 cursor-not-allowed'
            )}
            aria-invalid={!!error}
            aria-describedby={error ? 'url-error' : undefined}
          />
          {isSubmitting && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2">
              <LoadingSpinner />
            </div>
          )}
        </div>
        <Button
          onClick={handleSubmit}
          disabled={isDisabled || !url.trim()}
          isLoading={isSubmitting}
          className="shrink-0 px-4 sm:px-6"
          size="md"
        >
          추가
        </Button>
      </div>
      
      {error && (
        <p id="url-error" className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-red-500 flex items-center gap-1">
          <ErrorIcon />
          {error}
        </p>
      )}
      
      <p className="mt-1.5 sm:mt-2 text-[10px] sm:text-xs text-mist-gray">
        지원 형식: youtube.com/watch?v=..., youtu.be/..., m.youtube.com/watch?v=...
      </p>
    </div>
  );
}

function LinkIcon() {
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
        d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
      />
    </svg>
  );
}

function LoadingSpinner() {
  return (
    <svg
      className="animate-spin h-5 w-5 text-forest-green"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );
}

function ErrorIcon() {
  return (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
  );
}
