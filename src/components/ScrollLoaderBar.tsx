import type { RefObject } from 'react';
import { Loader2 } from 'lucide-react';

interface ScrollLoaderBarProps {
  sentinelRef: RefObject<HTMLDivElement | null>;
  isLoadingMore: boolean;
  hasMore: boolean;
  shownCount: number;
  totalCount: number;
}

export function ScrollLoaderBar({
  sentinelRef,
  isLoadingMore,
  hasMore,
  shownCount,
  totalCount,
}: ScrollLoaderBarProps) {
  if (!hasMore && !isLoadingMore) return null;

  return (
    <div
      ref={sentinelRef}
      aria-live="polite"
      className="mt-8 flex min-h-12 flex-col items-center justify-center gap-2 py-2"
    >
      {isLoadingMore ? (
        <div className="inline-flex items-center gap-2.5 rounded-full border border-mist bg-white px-4 py-2 text-xs font-semibold text-ink shadow-sm">
          <Loader2 size={14} className="animate-spin text-[#C8102E]" />
          <span>Loading more gadgets...</span>
        </div>
      ) : (
        <p className="text-[11px] font-medium tabular-nums text-muted">
          Showing {shownCount} of {totalCount} · Scroll for more
        </p>
      )}
    </div>
  );
}
