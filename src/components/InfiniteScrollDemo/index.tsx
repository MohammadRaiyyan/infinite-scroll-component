import { useRef } from "react";

import styles from "./ProductPage.module.css";
import { useInfinitePaginatedData } from "../../hooks/useInfinitePaginatedData";
import { fetchProducts } from "../../services/fake-api";
import InfiniteScroll from "../InfiniteScroll";

export default function ProductPage() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { items, hasMore, loadMore, initialLoading } =
    useInfinitePaginatedData(fetchProducts);

  return (
    <div ref={containerRef} className={styles.container}>
      {initialLoading ? (
        <SkeletonLoader />
      ) : (
        <InfiniteScroll
          scrollContainer={containerRef}
          hasMore={hasMore}
          onLoadMore={loadMore}
          loader={<SkeletonLoader />}
          endMessage={
            <div className={styles.endMessage}>End of list reached</div>
          }
        >
          <div className={styles.grid}>
            {items.map((item) => (
              <div
                key={item.id}
                id={item.id.toString()}
                className={styles.productCard}
              >
                <h3 style={{ margin: 0 }}>{item.name}</h3>
              </div>
            ))}
          </div>
        </InfiniteScroll>
      )}
    </div>
  );
}

function SkeletonLoader() {
  return (
    <div className={`${styles.grid} ${styles.skeletonGrid}`}>
      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
        <div key={n} className={styles.skeleton} />
      ))}
    </div>
  );
}
