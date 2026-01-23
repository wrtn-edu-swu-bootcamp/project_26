/**
 * URL 복사 방법 가이드 컴포넌트
 */

'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { AccordionItem } from '@/components/shared';

interface HelpGuideProps {
  className?: string;
  defaultOpen?: boolean;
}

type TabType = 'pc' | 'mobile';

export function HelpGuide({ className, defaultOpen = false }: HelpGuideProps) {
  const [activeTab, setActiveTab] = useState<TabType>('pc');

  const content = (
    <div className="space-y-6">
      {/* 탭 버튼 */}
      <div className="flex gap-2">
        <TabButton
          isActive={activeTab === 'pc'}
          onClick={() => setActiveTab('pc')}
        >
          💻 PC (웹)
        </TabButton>
        <TabButton
          isActive={activeTab === 'mobile'}
          onClick={() => setActiveTab('mobile')}
        >
          📱 모바일 (앱)
        </TabButton>
      </div>

      {/* PC 가이드 */}
      {activeTab === 'pc' && (
        <div className="space-y-4">
          <GuideStep number={1}>
            YouTube 웹사이트에 접속합니다
          </GuideStep>
          <GuideStep number={2}>
            좌측 메뉴에서 <strong>시청 기록</strong>을 클릭합니다
          </GuideStep>
          <GuideStep number={3}>
            최근 본 영상을 클릭하여 재생 페이지로 이동합니다
          </GuideStep>
          <GuideStep number={4}>
            주소창의 URL을 <strong>전체 선택(Ctrl+A)</strong> 후 <strong>복사(Ctrl+C)</strong>합니다
          </GuideStep>
          <GuideStep number={5}>
            이 페이지의 입력창에 <strong>붙여넣기(Ctrl+V)</strong>합니다
          </GuideStep>
        </div>
      )}

      {/* 모바일 가이드 */}
      {activeTab === 'mobile' && (
        <div className="space-y-4">
          <GuideStep number={1}>
            YouTube 앱을 실행합니다
          </GuideStep>
          <GuideStep number={2}>
            하단 메뉴에서 <strong>보관함</strong> 탭을 선택합니다
          </GuideStep>
          <GuideStep number={3}>
            <strong>시청 기록</strong>을 탭합니다
          </GuideStep>
          <GuideStep number={4}>
            영상 옆의 <strong>⋮ (더보기)</strong> 버튼을 탭합니다
          </GuideStep>
          <GuideStep number={5}>
            <strong>공유</strong> → <strong>링크 복사</strong>를 선택합니다
          </GuideStep>
          <GuideStep number={6}>
            이 페이지의 입력창에 <strong>붙여넣기</strong>합니다
          </GuideStep>
        </div>
      )}

      {/* 팁 섹션 */}
      <TipSection />
      
      {/* 주의사항 */}
      <WarningSection />
    </div>
  );

  return (
    <div className={cn('bg-cream-white rounded-xl border border-soft-gray', className)}>
      {/* 데스크톱: 항상 펼침, 모바일: 아코디언 */}
      <div className="hidden lg:block p-6">
        <h3 className="text-lg font-bold text-warm-black mb-4 flex items-center gap-2">
          📖 URL 복사 방법
        </h3>
        {content}
      </div>
      
      <div className="lg:hidden">
        <AccordionItem
          title={
            <span className="flex items-center gap-2">
              📖 URL 복사 방법
            </span>
          }
          defaultOpen={defaultOpen}
        >
          {content}
        </AccordionItem>
      </div>
    </div>
  );
}

// 탭 버튼
interface TabButtonProps {
  isActive: boolean;
  onClick: () => void;
  children: React.ReactNode;
}

function TabButton({ isActive, onClick, children }: TabButtonProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'px-4 py-2 rounded-xl text-sm font-medium transition-all',
        isActive
          ? 'bg-forest-green text-cream-white'
          : 'bg-soft-gray/50 text-mist-gray hover:bg-soft-gray'
      )}
    >
      {children}
    </button>
  );
}

// 가이드 스텝
interface GuideStepProps {
  number: number;
  children: React.ReactNode;
}

function GuideStep({ number, children }: GuideStepProps) {
  return (
    <div className="flex gap-3">
      <span className="w-6 h-6 rounded-full bg-forest-green/10 text-forest-green text-sm font-medium flex items-center justify-center shrink-0">
        {number}
      </span>
      <p className="text-sm text-warm-black leading-relaxed">{children}</p>
    </div>
  );
}

// 팁 섹션
function TipSection() {
  return (
    <div className="p-4 rounded-xl bg-sky-blue/10 border border-sky-blue/20">
      <h4 className="text-sm font-medium text-warm-black mb-2 flex items-center gap-2">
        💡 팁
      </h4>
      <ul className="space-y-2 text-sm text-mist-gray">
        <li className="flex items-start gap-2">
          <span className="text-sky-blue">•</span>
          <span>시청 기록이 안 보인다면? 설정에서 <strong className="text-warm-black">&ldquo;시청 기록 사용&rdquo;</strong>을 활성화하세요</span>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-sky-blue">•</span>
          <span>여러 개를 빠르게 입력하려면? <strong className="text-warm-black">&ldquo;일괄 붙여넣기&rdquo;</strong> 기능을 사용하세요</span>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-sky-blue">•</span>
          <span>30개가 부담된다면? 최소 <strong className="text-warm-black">10개</strong>만 입력해도 분석이 가능해요</span>
        </li>
      </ul>
    </div>
  );
}

// 주의사항 섹션
function WarningSection() {
  return (
    <div className="p-4 rounded-xl bg-sunset-orange/10 border border-sunset-orange/20">
      <h4 className="text-sm font-medium text-warm-black mb-2 flex items-center gap-2">
        ⚠️ 주의사항
      </h4>
      <ul className="space-y-2 text-sm text-mist-gray">
        <li className="flex items-start gap-2">
          <span className="text-sunset-orange">•</span>
          <span><strong className="text-warm-black">비공개/삭제된 영상</strong>은 분석할 수 없습니다</span>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-sunset-orange">•</span>
          <span>입력한 데이터는 분석 후 <strong className="text-warm-black">즉시 삭제</strong>됩니다</span>
        </li>
      </ul>
    </div>
  );
}
