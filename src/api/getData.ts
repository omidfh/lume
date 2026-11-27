import { mockData } from "../fakeData/data";
import type { Product, Size } from "../types/product";

type ProductFilters = {
  categories?: string[];
  colors?: string[];
  minPrice?: number;
  maxPrice?: number;
  size?: Size;
  newProducts?: boolean;
};

type ProductsResponse = {
  data: Product[];
  allItemsLength: number;
};

export function getAllProducts(items: {
  pageSize: number;
  page: number;
}): Promise<ProductsResponse> {
  return new Promise((resolve, reject) => {
    const start = (items.page - 1) * items.pageSize;
    const products = mockData.slice(start, start + items.pageSize);
    setTimeout(() => {
      const shouldFail = Math.random() < 0.1;
      if (shouldFail) {
        reject(new Error("Failed to load products"));
        return;
      }

      resolve({ data: [...products], allItemsLength: mockData.length });
    }, 2000);
  });
}

export function getSingleProduct(id: string): Promise<Product> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const foundProduct = mockData.find((item) => item.id === id);
      const shouldFail = Math.random() < 0.1;
      if (shouldFail || !foundProduct) {
        reject(new Error("Failed to load products"));
        return;
      }

      resolve(foundProduct);
    }, 2000);
  });
}

export function getFilteredProducts(
  filters: ProductFilters,
): Promise<Product[]> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const foundProducts = mockData.filter((item) => {
        const matchesCategory =
          !filters.categories?.length ||
          filters.categories.includes(item.category);

        const matchesColor =
          !filters.colors?.length ||
          item.colors.some((color) => filters.colors!.includes(color));

        const matchesMinPrice =
          filters.minPrice === undefined || item.price >= filters.minPrice;

        const matchesMaxPrice =
          filters.maxPrice === undefined || item.price <= filters.maxPrice;

        const matchesSize =
          !filters.size?.length ||
          item.sizes.some((size) => filters.size!.includes(size));

        return (
          matchesCategory &&
          matchesColor &&
          matchesMinPrice &&
          matchesMaxPrice &&
          matchesSize
        );
      });

      const shouldFail = Math.random() < 0.1;
      if (shouldFail || !foundProducts) {
        reject(new Error("Failed to load products"));
        return;
      }

      resolve(foundProducts);
    }, 2000);
  });
}

export function getAllNewProducts(items: {
  pageSize: number;
  page: number;
}): Promise<ProductsResponse> {
  return new Promise((resolve, reject) => {
    const start = (items.page - 1) * items.pageSize;
    const products = mockData.slice(start, start + items.pageSize);
    setTimeout(() => {
      const shouldFail = Math.random() < 0.1;
      if (shouldFail) {
        reject(new Error("Failed to load products"));
        return;
      }

      resolve({
        data: [...products.filter((item) => item.isNew)],
        allItemsLength: mockData.filter((item) => item.isNew).length,
      });
    }, 2000);
  });
}
