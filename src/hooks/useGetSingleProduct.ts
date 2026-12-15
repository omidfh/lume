import { getSingleProduct, NotFoundError } from "../api/getData";

import { queryOptions } from "@tanstack/react-query";

export function singleProductOptions(id: string) {
  return queryOptions({
    queryKey: ["singleProduct", id],
    queryFn: () => getSingleProduct(id),
    retry: (failureCount, error) => {
      if (error instanceof NotFoundError) return false;
      return failureCount < 3;
    },
  });
}
