import { Suspense, type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { DelayedLoading } from './DelayedLoading';
import { RouteLoadingRegion } from './RouteLoadingRegion';
export function MetricLoader({label='Loading telemetry',detail='Waiting for current data',className}:{label?:string;detail?:string;className?:string}) {
 return <DelayedLoading label={label}><div className={cn('flex min-h-[220px] w-full flex-col gap-5 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--bg1)] p-6',className)}>
   <span className="sr-only">{label}. {detail}</span>
   <div aria-hidden="true" className="flex flex-col gap-3"><div className="h-4 w-2/3 rounded bg-[var(--bg3)]"/><div className="h-3 w-1/2 rounded bg-[var(--bg2)]"/></div>
   <div aria-hidden="true" className="grid flex-1 grid-cols-3 gap-3">{[1,2,3].map(i=><div key={i} className="min-h-24 rounded bg-[var(--bg2)]"/>)}</div>
 </div></DelayedLoading>;
}
export function MetricRouteBoundary({children}:{children:ReactNode}) {return <Suspense fallback={<RouteLoadingRegion/>}>{children}</Suspense>}
