import { useInfiniteQuery } from "@tanstack/react-query";
import { getFilteredProducts, type ProductFilters } from "../api/getData";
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

  return useInfiniteQuery({
    enabled,

    queryKey: ["products", pageSize, filters],

    initialPageParam: 1,

    queryFn: ({ pageParam }) =>
      getFilteredProducts({ pageSize, page: pageParam, filters }),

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
