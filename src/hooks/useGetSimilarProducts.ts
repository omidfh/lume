import { useQuery } from "@tanstack/react-query";
import { getSimilarProducts } from "../api/getSimilarProducts";
import type { Product } from "../types/product";

export function useGetSimilarProducts(productDetails: Product) {
  const { data, isPending, isError, error, refetch, isRefetching } = useQuery({
    queryKey: [
      "similar-products",
      productDetails.id,
      productDetails.category,
      productDetails.gender,
    ],
    queryFn: () => getSimilarProducts(productDetails),
  });
  return { data, isPending, isError, error, refetch, isRefetching };
}
