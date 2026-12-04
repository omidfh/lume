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

// export function useBookings() {
//   const queryClient = useQueryClient();
//   const [searchParams] = useSearchParams();

//   //Filter
//   const filterValue = searchParams.get("status");

//   const filter =
//     !filterValue || filterValue === "all"
//       ? null
//       : { field: "status", value: filterValue, method: "eq" };

//   //Sort
//   const sortByRow = searchParams.get("sortBy") || "startDate-desc";

//   const [field, direction] = sortByRow.split("-");
//   const sortBy = { field, direction };

//   //Pagination
//   const page = !searchParams.get("page") ? 1 : Number(searchParams.get("page"));

//   //Query
//   const {
//     isLoading,
//     data: { data: bookings, count } = {},
//     error,
//   } = useQuery({
//     //query key hatman bayad array bashe
//     queryKey: ["bookings", filter, sortBy, page],
//     //query function hatman bayad Promis return kone
//     queryFn: () => getBookings({ filter, sortBy, page }),
//   });

//   //Pre-Fetching
//   const pageCount = Math.ceil(count / PAGE_SIZE);
//   //for next page
//   if (page < pageCount)
//     queryClient.prefetchQuery({
//       queryKey: ["bookings", filter, sortBy, page + 1],

//       queryFn: () => getBookings({ filter, sortBy, page: page + 1 }),
//     });
//   //for previous Page

//   if (page > 1)
//     queryClient.prefetchQuery({
//       queryKey: ["bookings", filter, sortBy, page + 1],

//       queryFn: () => getBookings({ filter, sortBy, page: page - 1 }),
//     });

//   return { isLoading, bookings, error, count };
// }
