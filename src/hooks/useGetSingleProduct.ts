import { useQuery } from "@tanstack/react-query";
import { getSingleProduct } from "../api/getData";

export function useGetSingleProduct(id: string) {
  const { data, isPending, isError, error, refetch, isRefetching } = useQuery({
    queryKey: ["singleProduct", id],
    queryFn: () => getSingleProduct(id),
  });
  return { data, isPending, isError, error, refetch, isRefetching };
}
