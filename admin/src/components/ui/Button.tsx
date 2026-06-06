import Link, { type LinkProps } from 'next/link';
import { type AnchorHTMLAttributes, type ButtonHTMLAttributes } from 'react';

import { cn } from '@/lib/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'icon';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

type LinkButtonProps = LinkProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
    variant?: ButtonVariant;
    size?: ButtonSize;
  };

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary-hover focus:ring-primary',
  secondary: 'border border-border bg-panel text-slate-700 hover:bg-muted focus:ring-slate-300',
  ghost: 'text-slate-600 hover:bg-muted focus:ring-slate-300',
  danger: 'bg-danger text-primary-foreground hover:bg-red-700 focus:ring-red-300'
};

const sizes: Record<ButtonSize, string> = {
  sm: 'min-h-9 px-3 text-sm',
  md: 'h-[var(--control-height)] px-4 text-sm',
  icon: 'h-10 w-10 px-0'
};

export function buttonStyles({
  className,
  variant = 'primary',
  size = 'md'
}: {
  className?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
}) {
  return cn(
    'inline-flex shrink-0 items-center justify-center gap-2 rounded-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-offset-1',
    variants[variant],
    sizes[size],
    className
  );
}

export function Button({ className, variant = 'primary', size = 'md', ...props }: ButtonProps) {
  return <button className={buttonStyles({ className, variant, size })} {...props} />;
}

export function LinkButton({
  className,
  variant = 'primary',
  size = 'md',
  ...props
}: LinkButtonProps) {
  return <Link className={buttonStyles({ className, variant, size })} {...props} />;
}
