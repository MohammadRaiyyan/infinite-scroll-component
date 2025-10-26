import { useCallback, useState } from "react";
import useInfiniteScrollObserver from "../hooks/useInfiniteScrollObserver";

interface Props {
  children: React.ReactNode;
  hasMore: boolean;
  scrollContainer: React.RefObject<HTMLDivElement | null>;
  onLoadMore: () => Promise<void>;
  loader?: React.ReactNode;
  endMessage?: React.ReactNode;
  threshold?: number;
}

export default function InfiniteScroll({
  children,
  hasMore,
  scrollContainer,
  onLoadMore,
  loader,
  endMessage,
  threshold = 0.3,
}: Props) {
  const [loading, setLoading] = useState(false);

  const handleLoadMore = useCallback(async () => {
    if (!hasMore || loading) return;
    setLoading(true);
    await onLoadMore();
    setLoading(false);
  }, [hasMore, loading, onLoadMore]);

  const sentinelRef = useInfiniteScrollObserver({
    intersectionAction: handleLoadMore,
    scrollContainer,
    threshold,
  });

  return (
    <>
      {children}

      {hasMore && <div ref={sentinelRef} style={{ height: 1 }} />}

      {loading && (loader ?? <p>Loading…</p>)}

      {!hasMore && endMessage}
    </>
  );
}
