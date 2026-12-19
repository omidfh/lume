import { keepPreviousData, useInfiniteQuery } from "@tanstack/react-query";
import { getAllNewProducts } from "../api/getData";
import { useSearchParams } from "react-router-dom";
import { parseSort } from "../tools/parseSort";

export function useGetNewArrivals(pageSize: number) {
  const [searchParams] = useSearchParams();

  const sortParam = searchParams.get("sort");

  const sort = parseSort(sortParam);

  return useInfiniteQuery({
    queryKey: ["newProducts", pageSize, sort],
    placeholderData: keepPreviousData,

    initialPageParam: 1,

    queryFn: ({ pageParam }) =>
      getAllNewProducts({ pageSize, page: pageParam, sort }),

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
