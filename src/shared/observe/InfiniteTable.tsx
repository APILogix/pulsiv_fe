import { DelayedLoading } from '@/shared/ui/loading/DelayedLoading';
import { useMediaQuery } from '@/shared/hooks/useMediaQuery';
import { Button } from '@/components/ui/button';
import { useState, useRef, useEffect, useMemo } from "react";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";
import { AnimatedEmptyState, type EmptyIllustration } from "@/shared/motion/AnimatedEmptyState";
import { VirtualList } from "./VirtualList";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";

export interface Column<T> {
  key: string;
  header: string;
  width?: string; // CSS grid track, e.g. "70px" or "1fr"
  align?: "left" | "right";
  cell: (item: T) => React.ReactNode;
}

export interface TablePagination {
  nextCursor?: string | null;
  previousCursor?: string | null;
  hasNext?: boolean;
  hasPrevious?: boolean;
  limit?: number;
  direction?: string;
}

interface InfiniteTableProps<T> {
  items: T[];
  queryKey: unknown[];
  columns: Column<T>[];
  getKey: (item: T) => string;
  onRowClick?: (item: T) => void;
  pageSize?: number;
  className?: string;
  emptyMessage?: string;
  emptyTitle?: string;
  emptyIllustration?: EmptyIllustration;
  emptyAction?: React.ReactNode;
  loading?: boolean;
  selectable?: boolean;
  selectedKeys?: Set<string>;
  onSelectToggle?: (id: string) => void;
  onSelectAllToggle?: (ids: string[]) => void;
  pagination?: TablePagination;
  onNextPage?: (nextCursor: string) => void;
  onPreviousPage?: () => void;
}

export function InfiniteTable<T>({
  items,
  queryKey,
  columns,
  getKey,
  onRowClick,
  pageSize = 20,
  className,
  emptyMessage = "No results.",
  emptyTitle,
  emptyIllustration = "search",
  emptyAction,
  loading = false,
  selectable = false,
  selectedKeys,
  onSelectToggle,
  onSelectAllToggle,
  pagination,
  onNextPage,
  onPreviousPage,
}: InfiniteTableProps<T>) {
  const compact = useMediaQuery('(max-width: 767px)');
  const [page, setPage] = useState(1);

  const keyString = JSON.stringify(queryKey);
  const prevKeyRef = useRef(keyString);
  useEffect(() => {
    if (prevKeyRef.current !== keyString) {
      prevKeyRef.current = keyString;
      setPage(1);
    }
  }, [keyString]);

  const visibleItems = useMemo(() => {
    return items.slice(0, page * pageSize);
  }, [items, page, pageSize]);

  const visibleKeys = useMemo(() => {
    return visibleItems.map(getKey);
  }, [visibleItems, getKey]);

  const isAllSelected = useMemo(() => {
    if (!selectedKeys || visibleKeys.length === 0) return false;
    return visibleKeys.every((k) => selectedKeys.has(k));
  }, [selectedKeys, visibleKeys]);

  const hasMore = visibleItems.length < items.length;

  const handleEndReached = () => {
    if (hasMore) {
      setPage((prev) => prev + 1);
    }
  };

  const gridTemplate = useMemo(() => {
    const colWidths = columns.map((c) => c.width ?? "1fr").join(" ");
    return selectable ? `44px ${colWidths}` : colWidths;
  }, [columns, selectable]);

  // Sticky pagination footer — always visible, never scrolled away
  const paginationFooter = (onPreviousPage || onNextPage) ? (
    <div className="flex min-h-14 flex-wrap gap-2 shrink-0 items-center justify-between border-t border-[var(--border)] bg-[var(--bg1)] px-4 text-[12px] text-[var(--text3)]">
      <div>
        <span>Showing <span className="font-[family-name:var(--mono)] tabular-nums text-[var(--text2)]">{items.length}</span> rows</span>
        {pagination?.limit ? <span> · page size <span className="font-[family-name:var(--mono)] tabular-nums">{pagination.limit}</span></span> : null}
      </div>
      <div className="flex items-center gap-2">
        {onPreviousPage && (
          <button
            type="button"
            disabled={!pagination?.hasPrevious}
            onClick={onPreviousPage}
            className="inline-flex items-center gap-1 rounded border border-[var(--border2)] px-2.5 py-1 text-[11px] font-medium text-[var(--text2)] transition-colors hover:border-[var(--text3)] hover:text-[var(--text)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronLeft className="size-3.5" />
            <span>Previous</span>
          </button>
        )}
        {onNextPage && (
          <button
            type="button"
            disabled={!pagination?.hasNext || !pagination?.nextCursor}
            onClick={() => pagination?.nextCursor && onNextPage(pagination.nextCursor)}
            className="inline-flex items-center gap-1 rounded border border-[var(--border2)] bg-[var(--bg2)] px-2.5 py-1 text-[11px] font-medium text-[var(--text)] transition-colors hover:bg-[var(--border2)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <span>Next</span>
            <ChevronRight className="size-3.5" />
          </button>
        )}
      </div>
    </div>
  ) : null;

  if (compact) return (
    <section aria-label="Results" aria-busy={loading || undefined} className={cn("min-w-0 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--bg1)]", className)}>
      {selectable && onSelectAllToggle && <div className="border-b border-[var(--border)] p-3"><Button type="button" variant="ghost" aria-pressed={isAllSelected} onClick={() => onSelectAllToggle(visibleKeys)}>{isAllSelected ? 'Clear selection' : 'Select visible records'}</Button></div>}
      {loading && visibleItems.length === 0 ? (
        <DelayedLoading><div className="divide-y divide-[var(--border)]">{[0,1,2].map(i => <div key={i} className="space-y-4 p-4" aria-hidden="true"><Skeleton className="h-5 w-2/3"/><div className="grid grid-cols-2 gap-4">{columns.slice(1).map(c => <div key={c.key} className="space-y-2"><Skeleton className="h-3 w-16"/><Skeleton className="h-4 w-3/4"/></div>)}</div></div>)}</div></DelayedLoading>
      ) : visibleItems.length === 0 ? (
        <AnimatedEmptyState illustration={emptyIllustration} title={emptyTitle ?? emptyMessage} description={emptyTitle ? emptyMessage : undefined} action={emptyAction} compact/>
      ) : (
        <div className={cn("divide-y divide-[var(--border)]", loading && "opacity-100")}>
          {visibleItems.map(item => {
            const key = getKey(item);
            const selected = selectedKeys?.has(key) ?? false;
            return <article key={key} className={cn("min-w-0 space-y-4 p-4", selected && "bg-[var(--brand-bg)]")}>
              <div className="min-w-0 break-words text-sm font-medium text-[var(--text)]">{columns[0]?.cell(item)}</div>
              <dl className="grid min-w-0 grid-cols-2 gap-x-4 gap-y-4">{columns.slice(1).map(c => <div key={c.key} className="min-w-0"><dt className="mb-1 text-xs text-[var(--text2)]">{c.header}</dt><dd className="min-w-0 break-words text-sm text-[var(--text)]">{c.cell(item)}</dd></div>)}</dl>
              {(selectable || onRowClick) && <div className="flex flex-wrap gap-2">{selectable && <Button type="button" variant="outline" aria-pressed={selected} aria-label={'Select record ' + key} onClick={() => onSelectToggle?.(key)}>{selected ? 'Selected' : 'Select'}</Button>}{onRowClick && <Button type="button" variant="secondary" onClick={() => onRowClick(item)}>Open details</Button>}</div>}
            </article>;
          })}
          {hasMore && <div className="p-4"><Button type="button" variant="outline" onClick={handleEndReached}>Show more records</Button></div>}
        </div>
      )}
      {paginationFooter}
    </section>
  );
  return (
    <div aria-busy={loading || undefined} className={cn("infinite-table flex min-h-[320px] min-w-0 flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--bg1)]", className)}>
      <div tabIndex={0} role="region" aria-label="Results table, scroll for more columns" className="min-w-0 overflow-x-auto">
      <div className="flex h-[min(60dvh,560px)] min-w-[720px] flex-col">
      {/* Sticky column header row */}
      <div
        className="grid shrink-0 items-center gap-3 border-b border-[var(--border)] bg-[var(--bg1)] px-4 py-2.5 text-[12px] font-medium text-[var(--text3)] select-none"
        style={{ gridTemplateColumns: gridTemplate }}
      >
        {selectable && (
          <button
            type="button"
            onClick={() => onSelectAllToggle?.(visibleKeys)}
            aria-label="Select all rows"
            className={cn(
              "flex size-11 items-center justify-center rounded border transition-colors cursor-pointer",
              isAllSelected
                ? "border-[var(--brand)] bg-[var(--brand)] text-[var(--brand-fg)]"
                : "border-[var(--border2)] bg-[var(--bg1)] hover:border-[var(--text2)]"
            )}
          >
            {isAllSelected && <Check className="size-3 stroke-[3]" />}
          </button>
        )}
        {columns.map((c) => (
          <span key={c.key} className={cn("truncate", c.align === "right" && "text-right")}>{c.header}</span>
        ))}
      </div>

      {/* Scrollable body — fills all remaining space between the header and footer */}
      {loading && visibleItems.length === 0 ? <DelayedLoading className="flex min-h-0 flex-1 flex-col"><div className="sidebar-scroll min-h-0 flex-1 overflow-y-auto">
          <div className="flex flex-col">
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                className="grid items-center gap-3 border-b border-[var(--border)] px-4 h-[52px] last:border-0"
                style={{ gridTemplateColumns: gridTemplate }}
              >
                {selectable && <Skeleton className="size-4 rounded" />}
                {columns.map((c) => (
                  <Skeleton key={c.key} className={cn("h-4", c.align === "right" ? "ml-auto w-1/2" : "w-3/4")} />
                ))}
              </div>
            ))}
          </div>
        </div></DelayedLoading> : visibleItems.length === 0 ? (
        <div className="sidebar-scroll min-h-0 flex-1 flex items-center justify-center">
          <AnimatedEmptyState
            illustration={emptyIllustration}
            title={emptyTitle ?? emptyMessage}
            description={emptyTitle ? emptyMessage : undefined}
            action={emptyAction}
            compact
          />
        </div>
      ) : (
        <VirtualList
          // Rows stay on screen while the next filter/page loads; dimming says
          // "updating" without swapping the table for a skeleton.
          className={cn(
            "min-h-0 flex-1 transition-opacity duration-200 ease-out motion-reduce:transition-none",
            loading && "opacity-60",
          )}
          height="fill"
          items={visibleItems}
          rowHeight={52}
          getKey={getKey}
          onEndReached={handleEndReached}
          renderRow={(item) => {
            const key = getKey(item);
            const selected = selectedKeys?.has(key) ?? false;
            const handleKeyDown = onRowClick
              ? (e: React.KeyboardEvent) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onRowClick(item);
                  }
                }
              : undefined;

            return (
              <div
                role={onRowClick ? "button" : undefined}
                tabIndex={onRowClick ? 0 : undefined}
                onClick={onRowClick ? () => onRowClick(item) : undefined}
                onKeyDown={handleKeyDown}
                className={cn(
                  "grid h-full w-full items-center gap-3 border-b border-[var(--border)] px-4 text-[13px] text-[var(--text)] transition-colors",
                  selected && "bg-[var(--brand)]/5",
                  onRowClick && "cursor-pointer hover:bg-[var(--bg2)]"
                )}
                style={{ gridTemplateColumns: gridTemplate }}
              >
                {selectable && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectToggle?.(key);
                    }}
                    aria-label={`Select row ${key}`}
                    className={cn(
                      "flex size-11 items-center justify-center rounded border transition-colors cursor-pointer",
                      selected
                        ? "border-[var(--brand)] bg-[var(--brand)] text-[var(--bg)]"
                        : "border-[var(--border2)] bg-[var(--bg1)] hover:border-[var(--text2)]"
                    )}
                  >
                    {selected && <Check className="size-3 stroke-[3]" />}
                  </button>
                )}
                {columns.map((c) => (
                  <div key={c.key} className={cn("min-w-0 truncate", c.align === "right" && "text-right")}>{c.cell(item)}</div>
                ))}
              </div>
            );
          }}
        />
      )}

      </div></div>
      {/* Always-visible pagination footer — never inside the scroll area */}
      {paginationFooter}
    </div>
  );
}
