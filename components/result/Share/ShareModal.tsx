/**
 * 공유 모달 컴포넌트
 * html2canvas, Web Share API 활용
 */

'use client';

import { useState } from 'react';
import html2canvas from 'html2canvas';
import { Modal, Button } from '@/components/shared';
import type { GamificationResult } from '@/types';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  gamification: GamificationResult;
}

export function ShareModal({ isOpen, onClose, gamification }: ShareModalProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [showCopySuccess, setShowCopySuccess] = useState(false);

  // 이미지로 저장
  const handleSaveImage = async () => {
    setIsGenerating(true);
    try {
      const element = document.getElementById('gamification');
      if (!element) {
        alert('결과 카드를 찾을 수 없습니다.');
        return;
      }

      const canvas = await html2canvas(element, {
        backgroundColor: '#FDF6E3',
        scale: 2,
        logging: false,
        useCORS: true,
      });

      canvas.toBlob((blob) => {
        if (!blob) {
          alert('이미지 생성에 실패했습니다.');
          return;
        }

        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.download = `yt-balance-result-${Date.now()}.png`;
        link.href = url;
        link.click();
        URL.revokeObjectURL(url);
      });
    } catch (error) {
      console.error('이미지 생성 오류:', error);
      alert('이미지 생성에 실패했습니다.');
    } finally {
      setIsGenerating(false);
    }
  };

  // 링크 복사
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShowCopySuccess(true);
      setTimeout(() => setShowCopySuccess(false), 2000);
    } catch (error) {
      console.error('링크 복사 오류:', error);
      alert('링크 복사에 실패했습니다.');
    }
  };

  // Web Share API로 공유
  const handleWebShare = async () => {
    const shareData = {
      title: 'YT Balance 분석 결과',
      text: `내 유튜브 균형 점수는 ${gamification.balanceScore}점! 시청 성향은 "${gamification.viewingType}"이에요.`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        // Fallback: 링크 복사
        await handleCopyLink();
      }
    } catch (error) {
      // 사용자가 취소한 경우는 무시
      if ((error as Error).name !== 'AbortError') {
        console.error('공유 오류:', error);
      }
    }
  };

  // 트위터/X 공유
  const handleTwitterShare = () => {
    const text = `내 유튜브 균형 점수는 ${gamification.balanceScore}점! 🌿\n시청 성향: ${gamification.viewingType}\n\n당신도 분석해보세요!`;
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(window.location.href)}`;
    window.open(url, '_blank', 'width=600,height=400');
  };

  // 인스타그램 (이미지 다운로드 후 안내)
  const handleInstagramShare = async () => {
    await handleSaveImage();
    alert('이미지가 저장되었습니다!\n\n인스타그램 앱에서 스토리에 이미지를 업로드해주세요.');
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="결과 공유하기">
      <div className="space-y-4">
        <p className="text-sm text-deep-forest/70 text-center mb-6">
          분석 결과를 친구들과 공유해보세요!
        </p>

        {/* 공유 옵션 버튼 */}
        <div className="space-y-3">
          {/* 이미지로 저장 */}
          <button
            onClick={handleSaveImage}
            disabled={isGenerating}
            className="w-full flex items-center gap-4 p-4 bg-white border-2 border-leaf-green/20 rounded-xl hover:border-forest-green hover:shadow-md transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <div className="w-12 h-12 bg-forest-green/10 rounded-full flex items-center justify-center text-2xl">
              {isGenerating ? '⏳' : '💾'}
            </div>
            <div className="flex-1 text-left">
              <p className="font-medium text-forest-green">
                {isGenerating ? '생성 중...' : '이미지로 저장'}
              </p>
              <p className="text-xs text-deep-forest/60">
                결과 카드를 이미지로 다운로드
              </p>
            </div>
          </button>

          {/* 링크 복사 */}
          <button
            onClick={handleCopyLink}
            className="w-full flex items-center gap-4 p-4 bg-white border-2 border-leaf-green/20 rounded-xl hover:border-forest-green hover:shadow-md transition-all duration-300 relative"
          >
            <div className="w-12 h-12 bg-sky-blue/10 rounded-full flex items-center justify-center text-2xl">
              {showCopySuccess ? '✅' : '🔗'}
            </div>
            <div className="flex-1 text-left">
              <p className="font-medium text-forest-green">
                {showCopySuccess ? '링크 복사됨!' : '링크 복사'}
              </p>
              <p className="text-xs text-deep-forest/60">
                결과 페이지 URL 복사하기
              </p>
            </div>
          </button>

          {/* Web Share (모바일 우선) */}
          {typeof navigator !== 'undefined' && 'share' in navigator && (
            <button
              onClick={handleWebShare}
              className="w-full flex items-center gap-4 p-4 bg-white border-2 border-leaf-green/20 rounded-xl hover:border-forest-green hover:shadow-md transition-all duration-300"
            >
              <div className="w-12 h-12 bg-leaf-green/10 rounded-full flex items-center justify-center text-2xl">
                📤
              </div>
              <div className="flex-1 text-left">
                <p className="font-medium text-forest-green">공유하기</p>
                <p className="text-xs text-deep-forest/60">
                  앱으로 바로 공유
                </p>
              </div>
            </button>
          )}

          {/* 트위터/X */}
          <button
            onClick={handleTwitterShare}
            className="w-full flex items-center gap-4 p-4 bg-white border-2 border-leaf-green/20 rounded-xl hover:border-forest-green hover:shadow-md transition-all duration-300"
          >
            <div className="w-12 h-12 bg-black/10 rounded-full flex items-center justify-center text-2xl">
              𝕏
            </div>
            <div className="flex-1 text-left">
              <p className="font-medium text-forest-green">X (트위터)</p>
              <p className="text-xs text-deep-forest/60">
                X에 결과 공유하기
              </p>
            </div>
          </button>

          {/* 인스타그램 스토리 */}
          <button
            onClick={handleInstagramShare}
            className="w-full flex items-center gap-4 p-4 bg-white border-2 border-leaf-green/20 rounded-xl hover:border-forest-green hover:shadow-md transition-all duration-300"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-2xl">
              📸
            </div>
            <div className="flex-1 text-left">
              <p className="font-medium text-forest-green">인스타그램</p>
              <p className="text-xs text-deep-forest/60">
                스토리에 이미지 업로드
              </p>
            </div>
          </button>
        </div>

        {/* 안내 메시지 */}
        <div className="mt-6 p-3 bg-leaf-green/10 rounded-lg">
          <p className="text-xs text-deep-forest/70 text-center">
            💡 공유하기 전에 개인정보가 포함되지 않았는지 확인해주세요
          </p>
        </div>

        {/* 닫기 버튼 */}
        <Button
          variant="ghost"
          onClick={onClose}
          className="w-full"
        >
          닫기
        </Button>
      </div>
    </Modal>
  );
}
