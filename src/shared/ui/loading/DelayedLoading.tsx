import { useEffect, useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

export const LOADING_VISIBILITY_DELAY = 120;

/** Delays presentation only. Children mount and requests run immediately. */
export function useDelayedPending(pending: boolean, identity = '') {
  const [visibleFor, setVisibleFor] = useState<string | null>(null);
  useEffect(() => {
    setVisibleFor(null);
    if (!pending) return;
    const timer = window.setTimeout(() => setVisibleFor(identity), LOADING_VISIBILITY_DELAY);
    return () => window.clearTimeout(timer);
  }, [pending, identity]);
  return pending && visibleFor === identity;
}

export function DelayedLoading({ children, className, label = 'Loading content' }: { children: ReactNode; className?: string; label?: string }) {
  const visible = useDelayedPending(true);
  return <div data-loading-presentation={visible ? 'visible' : 'reserved'} className={cn('min-w-0 w-full', className)} style={{ visibility: visible ? 'visible' : 'hidden' }} aria-hidden={!visible || undefined} role={visible ? 'status' : undefined} aria-label={visible ? label : undefined} aria-busy="true">{children}</div>;
}
