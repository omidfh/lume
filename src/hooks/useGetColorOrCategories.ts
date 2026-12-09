import { useQuery } from "@tanstack/react-query";
import { getCategories, getColors } from "../api/getColorsAndCategories";

export function useGetColor(type: "colors") {
  const { data, isPending, isError, error, refetch, isRefetching } = useQuery({
    queryKey: ["color", type],
    queryFn: () => getColors(type),
  });
  return { data, isPending, isError, error, refetch, isRefetching };
}

export function useGetCategories(type: "category") {
  const { data, isPending, isError, error, refetch, isRefetching } = useQuery({
    queryKey: ["color", type],
    queryFn: () => getCategories(type),
  });
  return { data, isPending, isError, error, refetch, isRefetching };
}
