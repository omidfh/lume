import { useInfiniteQuery } from "@tanstack/react-query";
import { getAllNewProducts } from "../api/getData";

export function useGetNewArrivals(pageSize: number) {
  return useInfiniteQuery({
    queryKey: ["newProducts", pageSize],

    initialPageParam: 1,

    queryFn: ({ pageParam }) =>
      getAllNewProducts({ pageSize, page: pageParam }),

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
