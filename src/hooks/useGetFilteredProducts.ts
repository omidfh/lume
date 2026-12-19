import { useInfiniteQuery, keepPreviousData } from "@tanstack/react-query";
import {
  getAllProducts,
  getFilteredProducts,
  type ProductFilters,
} from "../api/getData";
import { useSearchParams } from "react-router-dom";
import type { Size, Sort } from "../types/product";
import { parsePrice } from "../tools/parsePrice";

export function isSize(value: string | undefined): value is Size {
  return (
    value === "XS" ||
    value === "S" ||
    value === "M" ||
    value === "L" ||
    value === "XL" ||
    value === "XXL"
  );
}

export function isSort(value: string | null): value is Sort {
  return (
    value === "newest" ||
    value === "price-asc" ||
    value === "price-desc" ||
    value === "in-stock"
  );
}

export function useGetFilteredProducts(pageSize: number, enabled = true) {
  const [searchParams] = useSearchParams();
  const sortParam = searchParams.get("sort");
  const min = searchParams.get("minPrice");
  const max = searchParams.get("maxPrice");

  const sizeParam = searchParams.get("size")?.toUpperCase();
  const size = isSize(sizeParam) ? sizeParam : undefined;
  const sort = isSort(sortParam) ? sortParam : "newest";

  const minPrice = parsePrice(min);

  const maxPrice = parsePrice(max);

  const filters: ProductFilters = {
    categories: searchParams.getAll("categories"),
    colors: searchParams.getAll("colors"),
    size,
    minPrice,
    maxPrice,
    sort,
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
        : getAllProducts({ pageSize, page: pageParam, sort }),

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
