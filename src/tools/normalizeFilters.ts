import type { ProductFilters } from "../api/getData";

export function normalizeFilters(filters: ProductFilters) {
  return JSON.stringify({
    categories: [...(filters.categories ?? [])].sort(),
    colors: [...(filters.colors ?? [])].sort(),
    size: filters.size || "",
    minPrice: filters.minPrice,
    maxPrice: filters.maxPrice,
  });
}
