import { useQuery } from "@tanstack/react-query";
import { getInStockItems } from "../api/getInStockItems";

export function useGetInStockItems(ids: string[]) {
  const { data, isPending, isError, error, refetch, isRefetching } = useQuery({
    queryKey: ["inStocks", ids],
    queryFn: () => getInStockItems(ids),
    enabled: ids.length > 0,
  });
  return { data, isPending, isError, error, refetch, isRefetching };
}
