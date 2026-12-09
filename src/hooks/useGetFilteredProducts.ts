import { useInfiniteQuery, keepPreviousData } from "@tanstack/react-query";
import {
  getAllProducts,
  getFilteredProducts,
  type ProductFilters,
} from "../api/getData";
import { useSearchParams } from "react-router-dom";
import type { Size } from "../types/product";

export function useGetFilteredProducts(pageSize: number, enabled = true) {
  const [searchParams] = useSearchParams();
  const min = searchParams.get("minPrice");
  const max = searchParams.get("maxPrice");

  function isSize(value: string | undefined): value is Size {
    return (
      value === "XS" ||
      value === "S" ||
      value === "M" ||
      value === "L" ||
      value === "XL" ||
      value === "XXL"
    );
  }

  const sizeParam = searchParams.get("size")?.toUpperCase();
  const size = isSize(sizeParam) ? sizeParam : undefined;

  const minPrice = min !== null ? Number(min) : undefined;
  const maxPrice = max !== null ? Number(max) : undefined;

  const filters: ProductFilters = {
    categories: searchParams.getAll("categories"),
    colors: searchParams.getAll("colors"),
    size,
    minPrice,
    maxPrice,
  };

  const hasFilters =
    !!filters.categories?.length ||
    !!filters.colors?.length ||
    !!filters.size ||
    filters.minPrice !== undefined ||
    filters.maxPrice !== undefined;

  return useInfiniteQuery({
    enabled,
    placeholderData: keepPreviousData,

    queryKey: ["products", pageSize, filters],

    initialPageParam: 1,

    queryFn: ({ pageParam }) =>
      hasFilters
        ? getFilteredProducts({ pageSize, page: pageParam, filters })
        : getAllProducts({ pageSize, page: pageParam }),

    getNextPageParam: (lastPage, allPages, lastPageParam) => {
      const loadedCount = allPages.reduce(
        (total, page) => total + page.data.length,
        0,
      );

      return loadedCount < lastPage.allItemsLength
        ? lastPageParam + 1
        : undefined;
    },
  });
}
