import { useState, useEffect, useCallback, useTransition } from "react";

interface FetchFn<T> {
  (page: number): Promise<{ data: T[]; totalPages: number }>;
}

export function useInfinitePaginatedData<T>(fetchFn: FetchFn<T>) {
  const [items, setItems] = useState<T[]>([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const [isPending, startTransition] = useTransition();
  const [isPendingMore, setIsPendingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const hasMore = currentPage < totalPages;

  const fetchPage = useCallback(
    async (page: number) => {
      const res = await fetchFn(page);
      setItems((prev) => [...prev, ...res.data]);
      setTotalPages(res.totalPages);
      setCurrentPage(page);
    },
    [fetchFn],
  );
  /*
   * Load initial data on mount
   */
  useEffect(() => {
    setItems([]);
    startTransition(async () => {
      try {
        console.log("Fetching initial data");
        await fetchPage(1);
      } catch (err) {
        setError("Failed to load initial data");
        console.error(err);
      }
    });
  }, [fetchPage]);

  const loadMore = useCallback(async () => {
    if (!hasMore || isPendingMore) return;

    try {
      setIsPendingMore(true);
      console.log("Fetching more data", currentPage + 1);
      await fetchPage(currentPage + 1);
    } catch (err) {
      setError("Failed to load more data");
      console.error(err);
    } finally {
      setIsPendingMore(false);
    }
  }, [hasMore, isPendingMore, fetchPage, currentPage]);

  return {
    items,
    currentPage,
    totalPages,
    hasMore,
    initialLoading: isPending,
    error,
    loadMore,
  };
}
