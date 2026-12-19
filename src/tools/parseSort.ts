import type { Sort } from "../types/product";

function isSort(value: string | null): value is Sort {
  return (
    value === "newest" ||
    value === "price-asc" ||
    value === "price-desc" ||
    value === "in-stock"
  );
}

export function parseSort(sort: string | null): Sort {
  return isSort(sort) ? sort : "newest";
}
