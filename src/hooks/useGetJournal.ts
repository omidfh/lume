import { useQuery } from "@tanstack/react-query";
import { getJournal } from "../api/getJournal";

export function useGetJournal(amount?: number) {
  return useQuery({
    queryKey: ["singleProduct", amount],
    queryFn: () => getJournal(amount),
    retry: 3,
  });
}
