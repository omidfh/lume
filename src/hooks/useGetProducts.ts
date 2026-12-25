import { useInfiniteQuery } from "@tanstack/react-query";
import { getAllProducts } from "../api/getData";

export function useGetProducts(pageSize: number, enabled = true) {
  return useInfiniteQuery({
    enabled,
    queryKey: ["products", pageSize],

    initialPageParam: 1,

    queryFn: ({ pageParam }) => getAllProducts({ pageSize, page: pageParam }),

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
