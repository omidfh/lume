import { useQuery } from "@tanstack/react-query";
import { getCategories, getColors } from "../api/getColorsAndCategories";

export function useGetColor(type: "colors") {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["color", type],
    queryFn: () => getColors(type),
  });
  return { data, isPending, isError, error };
}

export function useGetCategories(type: "category") {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["color", type],
    queryFn: () => getCategories(type),
  });
  return { data, isPending, isError, error };
}
