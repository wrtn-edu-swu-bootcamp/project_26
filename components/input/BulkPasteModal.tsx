/**
 * 여러 URL 일괄 붙여넣기 모달 컴포넌트
 */

'use client';

import { useState, useCallback } from 'react';
import { Modal, ModalFooter, Button } from '@/components/shared';
import { extractUrlsFromText } from '@/lib/youtube';

interface BulkPasteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (urls: string[]) => Promise<{ success: number; failed: number }>;
  maxUrls?: number;
  currentCount: number;
}

export function BulkPasteModal({
  isOpen,
  onClose,
  onSubmit,
  maxUrls = 30,
  currentCount,
}: BulkPasteModalProps) {
  const [text, setText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<{ success: number; failed: number } | null>(null);

  const availableSlots = maxUrls - currentCount;
  const extractedUrls = extractUrlsFromText(text);
  const urlCount = extractedUrls.length;

  const handleSubmit = useCallback(async () => {
    if (urlCount === 0) return;

    setIsSubmitting(true);
    setResult(null);

    try {
      // 사용 가능한 슬롯만큼만 처리
      const urlsToAdd = extractedUrls.slice(0, availableSlots);
      const submitResult = await onSubmit(urlsToAdd);
      setResult(submitResult);

      // 성공 시 텍스트 초기화
      if (submitResult.success > 0) {
        setText('');
      }
    } catch {
      // 에러는 상위에서 toast로 처리
    } finally {
      setIsSubmitting(false);
    }
  }, [extractedUrls, availableSlots, onSubmit, urlCount]);

  const handleClose = () => {
    setText('');
    setResult(null);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="여러 개 한번에 붙여넣기"
      size="xl"
    >
      <div className="space-y-3 sm:space-y-4">
        <p className="text-xs sm:text-sm text-mist-gray">
          YouTube URL을 여러 개 붙여넣어주세요. (한 줄에 하나씩, 최대 {availableSlots}개 추가 가능)
        </p>

        {/* 텍스트 입력 영역 */}
        <div>
          <textarea
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setResult(null);
            }}
            placeholder={`https://youtube.com/watch?v=VIDEO_ID_1\nhttps://youtube.com/watch?v=VIDEO_ID_2\nhttps://youtu.be/VIDEO_ID_3\n...`}
            className="w-full h-48 sm:h-64 px-3 sm:px-4 py-2 sm:py-3 rounded-xl border-2 border-soft-gray bg-cream-white
                       focus:border-forest-green focus:outline-none resize-none
                       placeholder:text-mist-gray text-xs sm:text-sm font-mono"
            disabled={isSubmitting}
          />
        </div>

        {/* URL 감지 결과 */}
        <div className="flex items-center justify-between text-xs sm:text-sm">
          <span className="text-mist-gray">
            {urlCount > 0 ? (
              <>
                <span className="text-forest-green font-medium">{urlCount}개</span>의 URL이 감지되었습니다
                {urlCount > availableSlots && (
                  <span className="text-sunset-orange ml-2">
                    (최대 {availableSlots}개만 추가됩니다)
                  </span>
                )}
              </>
            ) : (
              text.trim() ? '유효한 YouTube URL이 없습니다' : 'URL을 붙여넣어주세요'
            )}
          </span>
        </div>

        {/* 결과 메시지 */}
        {result && (
          <div className="p-3 sm:p-4 rounded-xl bg-soft-gray/50">
            {result.success > 0 && (
              <p className="text-xs sm:text-sm text-forest-green flex items-center gap-2">
                <SuccessIcon />
                {result.success}개 영상이 추가되었습니다
              </p>
            )}
            {result.failed > 0 && (
              <p className="text-xs sm:text-sm text-sunset-orange flex items-center gap-2 mt-1">
                <WarningIcon />
                {result.failed}개 영상은 추가하지 못했습니다 (중복 또는 접근 불가)
              </p>
            )}
          </div>
        )}

        {/* 팁 */}
        <div className="p-3 sm:p-4 rounded-xl bg-sky-blue/10 border border-sky-blue/20">
          <p className="text-xs sm:text-sm text-warm-black flex items-start gap-2">
            <span className="text-sky-blue shrink-0">💡</span>
            <span>
              YouTube 시청 기록에서 여러 영상의 URL을 복사해서 한 번에 붙여넣으세요.
              줄바꿈, 쉼표, 공백으로 구분된 URL을 자동으로 인식합니다.
            </span>
          </p>
        </div>
      </div>

      <ModalFooter className="flex-col sm:flex-row gap-2 sm:gap-3">
        <Button 
          variant="secondary" 
          onClick={handleClose} 
          disabled={isSubmitting}
          className="w-full sm:w-auto order-2 sm:order-1"
        >
          취소
        </Button>
        <Button
          onClick={handleSubmit}
          disabled={urlCount === 0 || isSubmitting}
          isLoading={isSubmitting}
          className="w-full sm:w-auto order-1 sm:order-2"
        >
          {urlCount > 0 ? `${Math.min(urlCount, availableSlots)}개 URL 추가` : 'URL 추가'}
        </Button>
      </ModalFooter>
    </Modal>
  );
}

function SuccessIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  );
}

function WarningIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  );
}
