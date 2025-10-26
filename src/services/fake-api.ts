export interface Product {
  id: string;
  name: string;
}

const TOTAL_ITEMS = 60;
const PAGE_SIZE = 9;

const allProducts: Product[] = Array.from({ length: TOTAL_ITEMS }, (_, i) => ({
  id: crypto.getRandomValues(new Uint32Array(1))[0].toString(),
  name: `Product ${i + 1}`,
}));

export function fetchProducts(page: number): Promise<{
  data: Product[];
  totalPages: number;
}> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const start = (page - 1) * PAGE_SIZE;
      const end = start + PAGE_SIZE;
      resolve({
        data: allProducts.slice(start, end),
        totalPages: Math.ceil(TOTAL_ITEMS / PAGE_SIZE),
      });
    }, 3000);
  });
}
