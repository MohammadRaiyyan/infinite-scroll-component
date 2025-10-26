import { useEffect, useRef } from "react";

interface Props {
  intersectionAction: () => Promise<void>;
  scrollContainer: React.RefObject<HTMLDivElement | null>;
  threshold?: number;
}

export default function useInfiniteScrollObserver({
  intersectionAction,
  scrollContainer,
  threshold = 0.8,
}: Props) {
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const isLoadingRef = useRef(false);

  useEffect(() => {
    const container = scrollContainer.current;
    const sentinel = sentinelRef.current;
    if (!container || !sentinel) return;

    const observer = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting || isLoadingRef.current) return;

        isLoadingRef.current = true;
        await intersectionAction();
        isLoadingRef.current = false;
      },
      {
        root: container,
        threshold,
      },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [scrollContainer, threshold, intersectionAction]);

  return sentinelRef;
}
