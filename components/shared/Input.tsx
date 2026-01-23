/**
 * 입력 필드 컴포넌트
 */

import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, leftIcon, rightIcon, className, id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-xs sm:text-sm font-medium text-warm-black mb-1.5 sm:mb-2"
          >
            {label}
          </label>
        )}
        <div className="relative">
          {leftIcon && (
            <div className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-mist-gray">
              {leftIcon}
            </div>
          )}
          <input
            ref={ref}
            id={inputId}
            className={cn(
              'input-field text-sm sm:text-base h-12 sm:h-[52px]',
              leftIcon && 'pl-10 sm:pl-12',
              rightIcon && 'pr-10 sm:pr-12',
              error && 'border-red-500 focus:border-red-500 focus:shadow-none',
              className
            )}
            aria-invalid={!!error}
            aria-describedby={error ? `${inputId}-error` : undefined}
            {...props}
          />
          {rightIcon && (
            <div className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-mist-gray">
              {rightIcon}
            </div>
          )}
        </div>
        {error && (
          <p id={`${inputId}-error`} className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-red-500">
            {error}
          </p>
        )}
        {hint && !error && (
          <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-mist-gray">{hint}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
