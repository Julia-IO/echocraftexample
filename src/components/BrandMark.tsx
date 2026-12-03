import { cn } from '@/lib/utils';

export function BrandMark({ className }: { className?: string }) {
  return (
    <span className={cn('brand-mark inline-flex shrink-0 items-center justify-center', className)} aria-hidden="true">
      <svg viewBox="0 0 32 32" className="h-8 w-8" fill="none">
        <circle cx="7" cy="16" r="2.88" fill="currentColor" />
        <path d="M13 10a9 9 0 0 1 0 12" stroke="currentColor" strokeWidth="2.24" strokeLinecap="round" />
        <path d="M19 6a15 15 0 0 1 0 20" stroke="currentColor" strokeWidth="2.24" strokeLinecap="round" opacity=".6" />
        <path d="M25 3a20 20 0 0 1 0 26" stroke="currentColor" strokeWidth="2.24" strokeLinecap="round" opacity=".3" />
      </svg>
    </span>
  );
}
