/**
 * 배지 컴포넌트
 */

import { type ReactNode } from 'react';
import { cn } from '@/lib/utils';

type BadgeVariant = 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info';
type BadgeSize = 'sm' | 'md' | 'lg';

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  icon?: ReactNode;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: 'bg-soft-gray text-warm-black',
  primary: 'bg-forest-green/10 text-forest-green',
  success: 'bg-leaf-green/20 text-deep-forest',
  warning: 'bg-cream-yellow text-warm-black',
  danger: 'bg-red-100 text-red-600',
  info: 'bg-sky-blue/20 text-sky-blue',
};

const sizeStyles: Record<BadgeSize, string> = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-3 py-1 text-sm',
  lg: 'px-4 py-1.5 text-base',
};

export function Badge({
  children,
  variant = 'default',
  size = 'md',
  icon,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 font-medium rounded-full',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </span>
  );
}

// 아이콘 배지 (원형)
interface IconBadgeProps {
  icon: ReactNode;
  variant?: BadgeVariant;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const iconSizeStyles = {
  sm: 'w-6 h-6 text-xs',
  md: 'w-8 h-8 text-sm',
  lg: 'w-10 h-10 text-base',
};

export function IconBadge({
  icon,
  variant = 'default',
  size = 'md',
  className,
}: IconBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center justify-center rounded-full',
        variantStyles[variant],
        iconSizeStyles[size],
        className
      )}
    >
      {icon}
    </span>
  );
}
