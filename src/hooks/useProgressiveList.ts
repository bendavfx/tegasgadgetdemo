import { useEffect, useRef, useState } from 'react';

interface UseProgressiveListOptions {
  totalItems: number;
  initialCount?: number;
  batchSize?: number;
  loadDelayMs?: number;
  resetKey?: string;
}

export function useProgressiveList({
  totalItems,
  initialCount = 6,
  batchSize = 6,
  loadDelayMs = 450,
  resetKey = '',
}: UseProgressiveListOptions) {
  const [visibleCount, setVisibleCount] = useState(initialCount);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const prevResetKeyRef = useRef(resetKey);

  // Reset visible count cleanly when filters/category/sort change
  useEffect(() => {
    if (prevResetKeyRef.current !== resetKey) {
      prevResetKeyRef.current = resetKey;
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      setIsLoadingMore(false);
      setVisibleCount(initialCount);
    }
  }, [resetKey, initialCount]);

  // Clear pending timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const hasMore = visibleCount < totalItems;

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || !hasMore || isLoadingMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        observer.disconnect();
        setIsLoadingMore(true);
        timerRef.current = window.setTimeout(() => {
          setVisibleCount((prev) => Math.min(prev + batchSize, totalItems));
          setIsLoadingMore(false);
          timerRef.current = null;
        }, loadDelayMs);
      },
      { rootMargin: '60px 0px', threshold: 0.1 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, isLoadingMore, batchSize, totalItems, loadDelayMs]);

  return {
    visibleCount,
    isLoadingMore,
    hasMore,
    sentinelRef,
  };
}
