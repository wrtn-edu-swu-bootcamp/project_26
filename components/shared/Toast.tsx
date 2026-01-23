/**
 * 토스트 알림 컴포넌트
 */

'use client';

import { useToasts, useUIStore, type ToastType } from '@/store';
import { cn } from '@/lib/utils';

const toastStyles: Record<ToastType, { bg: string; icon: string }> = {
  success: {
    bg: 'bg-forest-green text-cream-white',
    icon: '✓',
  },
  error: {
    bg: 'bg-red-500 text-white',
    icon: '✕',
  },
  warning: {
    bg: 'bg-cream-yellow text-warm-black',
    icon: '!',
  },
  info: {
    bg: 'bg-sky-blue text-warm-black',
    icon: 'i',
  },
};

export function ToastContainer() {
  const toasts = useToasts();
  const removeToast = useUIStore((state) => state.removeToast);

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed top-4 sm:bottom-4 sm:top-auto right-4 left-4 sm:left-auto z-50 flex flex-col gap-2 max-w-sm sm:mx-0 mx-auto"
      aria-live="polite"
      aria-atomic="true"
      style={{
        top: 'max(1rem, env(safe-area-inset-top))',
      }}
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={cn(
            'flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl shadow-hover animate-slide-up',
            toastStyles[toast.type].bg
          )}
          role="alert"
        >
          <span className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center rounded-full bg-white/20 text-xs sm:text-sm font-bold">
            {toastStyles[toast.type].icon}
          </span>
          <p className="flex-1 text-xs sm:text-sm">{toast.message}</p>
          <button
            onClick={() => removeToast(toast.id)}
            className="flex-shrink-0 p-1 hover:bg-white/20 rounded-full transition-colors min-w-[32px] min-h-[32px] flex items-center justify-center"
            aria-label="닫기"
          >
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
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      ))}
    </div>
  );
}
