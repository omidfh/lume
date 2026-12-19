import { mockData } from "../fakeData/data";
import { sortProducts } from "../tools/sortProducts";
import type { Product, Size, Sort } from "../types/product";

export class NotFoundError extends Error {}

export type ProductFilters = {
  categories?: string[];
  colors?: string[];
  minPrice?: number;
  maxPrice?: number;
  size?: Size;
  sort?: Sort;
  newProducts?: boolean;
};

type GetFilteredItems = {
  filters: ProductFilters;
  pageSize: number;
  page: number;
};

type ProductsResponse = {
  data: Product[];
  allItemsLength: number;
};

export function getAllProducts(items: {
  pageSize: number;
  page: number;
  sort?: Sort;
}): Promise<ProductsResponse> {
  return new Promise((resolve, reject) => {
    const start = (items.page - 1) * items.pageSize;
    const sortedProducts = items.sort
      ? sortProducts(items.sort, mockData)
      : mockData;

    const products = sortedProducts.slice(start, start + items.pageSize);
    setTimeout(() => {
      const shouldFail = import.meta.env.DEV && Math.random() < 0.1;
      if (shouldFail) {
        reject(new Error("Failed to load products"));
        return;
      }

      resolve({ data: [...products], allItemsLength: sortedProducts.length });
    }, 2000);
  });
}

export function getSingleProduct(id: string): Promise<Product> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const foundProduct = mockData.find((item) => item.id === id);
      const shouldFail = import.meta.env.DEV && Math.random() < 0.1;
      if (shouldFail) {
        reject(new Error("Failed to load products"));
        return;
      }
      if (!foundProduct) {
        reject(new NotFoundError("product not found"));
        return;
      }

      resolve(foundProduct);
    }, 2000);
  });
}

export function getFilteredProducts(
  items: GetFilteredItems,
): Promise<ProductsResponse> {
  return new Promise((resolve, reject) => {
    const start = (items.page - 1) * items.pageSize;

    setTimeout(() => {
      const foundProducts = mockData.filter((item) => {
        const matchesCategory =
          !items.filters.categories?.length ||
          items.filters.categories.includes(item.category);

        const matchesColor =
          !items.filters.colors?.length ||
          item.colors.some((color) => items.filters.colors!.includes(color));

        const matchesMinPrice =
          items.filters.minPrice === undefined ||
          item.price >= items.filters.minPrice;

        const matchesMaxPrice =
          items.filters.maxPrice === undefined ||
          item.price <= items.filters.maxPrice;

        const matchesSize =
          !items.filters.size?.length ||
          item.sizes.some((size) => items.filters.size === size);

        return (
          matchesCategory &&
          matchesColor &&
          matchesMinPrice &&
          matchesMaxPrice &&
          matchesSize
        );
      });

      const shouldFail = import.meta.env.DEV && Math.random() < 0.1;
      if (shouldFail || !foundProducts) {
        reject(new Error("Failed to load products"));
        return;
      }
      const sortedProducts = items.filters.sort
        ? sortProducts(items.filters.sort, foundProducts)
        : foundProducts;
      const products = sortedProducts.slice(start, start + items.pageSize);

      resolve({ data: [...products], allItemsLength: sortedProducts.length });
    }, 2000);
  });
}

export function getAllNewProducts(items: {
  pageSize: number;
  page: number;
  sort?: Sort;
}): Promise<ProductsResponse> {
  return new Promise((resolve, reject) => {
    const newProducts = mockData.filter((item) => item.isNew);
    const sortedProducts = items.sort
      ? sortProducts(items.sort, newProducts)
      : newProducts;
    const start = (items.page - 1) * items.pageSize;
    const products = sortedProducts.slice(start, start + items.pageSize);
    setTimeout(() => {
      const shouldFail = import.meta.env.DEV && Math.random() < 0.1;
      if (shouldFail) {
        reject(new Error("Failed to load products"));
        return;
      }

      resolve({
        data: [...products],
        allItemsLength: sortedProducts.length,
      });
    }, 2000);
  });
}
