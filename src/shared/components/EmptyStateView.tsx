import type { ReactNode } from 'react';
import { Inbox, RefreshCw, type LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

/** A quiet, actionable state. Existing domain actions always take precedence. */
export function EmptyStateView({ icon: Icon = Inbox, title, description, action, secondaryAction, hint, className, compact = false }: {
  icon?: LucideIcon; title: string; description?: ReactNode; action?: ReactNode; secondaryAction?: ReactNode; hint?: ReactNode; className?: string; compact?: boolean;
}) {
  return <div className={cn('state-panel flex min-w-0 w-full flex-col items-center justify-center text-center', compact ? 'px-4 py-8' : 'px-6 py-12', className)}>
    <span className="mb-4 inline-flex size-11 items-center justify-center rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--bg2)] text-[var(--text2)]"><Icon className="size-5" aria-hidden="true" /></span>
    <h3 className="text-[14px] font-semibold text-[var(--text)]">{title}</h3>
    <p className="mt-2 max-w-[48ch] text-[14px] leading-relaxed text-[var(--text2)]">{description ?? 'There is nothing to display here yet.'}</p>
    <div className="mt-5 flex flex-wrap items-center justify-center gap-2">{action || secondaryAction ? <>{action}{secondaryAction}</> : <Button type="button" variant="outline" onClick={() => window.location.reload()}><RefreshCw className="size-4" aria-hidden="true" />Refresh view</Button>}</div>
    {hint && <div className="mt-3 max-w-[48ch] text-[12px] leading-relaxed text-[var(--text3)]">{hint}</div>}
  </div>;
}
