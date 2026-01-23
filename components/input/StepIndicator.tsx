/**
 * 3단계 진행 표시 컴포넌트
 */

import { cn } from '@/lib/utils';

export type Step = 'input' | 'loading' | 'result';

interface StepIndicatorProps {
  currentStep: Step;
  className?: string;
}

const steps: { id: Step; label: string }[] = [
  { id: 'input', label: '입력' },
  { id: 'loading', label: '분석' },
  { id: 'result', label: '결과' },
];

export function StepIndicator({ currentStep, className }: StepIndicatorProps) {
  const currentIndex = steps.findIndex((step) => step.id === currentStep);

  return (
    <div className={cn('flex items-center justify-center gap-1 sm:gap-2', className)}>
      {steps.map((step, index) => {
        const isCompleted = index < currentIndex;
        const isCurrent = index === currentIndex;
        const isUpcoming = index > currentIndex;

        return (
          <div key={step.id} className="flex items-center">
            {/* Step indicator */}
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  'w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium transition-all duration-300',
                  isCompleted && 'bg-forest-green text-cream-white',
                  isCurrent && 'bg-forest-green text-cream-white ring-2 sm:ring-4 ring-forest-green/20',
                  isUpcoming && 'bg-soft-gray text-mist-gray'
                )}
              >
                {isCompleted ? (
                  <CheckIcon />
                ) : (
                  <span>{index + 1}</span>
                )}
              </div>
              <span
                className={cn(
                  'mt-1.5 sm:mt-2 text-[10px] sm:text-xs font-medium transition-colors',
                  isCurrent ? 'text-forest-green' : 'text-mist-gray'
                )}
              >
                {step.label}
              </span>
            </div>

            {/* Connector line */}
            {index < steps.length - 1 && (
              <div
                className={cn(
                  'w-8 sm:w-12 md:w-16 h-0.5 mx-1 sm:mx-2 transition-colors duration-300',
                  index < currentIndex ? 'bg-forest-green' : 'bg-soft-gray'
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

function CheckIcon() {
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
        d="M5 13l4 4L19 7"
      />
    </svg>
  );
}
