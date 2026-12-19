import type { CollectionSort } from "../types/collectionSortType";

export const collectionSortOptions: CollectionSort[] = [
  { name: "Newest Arrivals", value: "newest" },
  { name: "Price (asc)", value: "price-asc" },
  { name: "Price (desc)", value: "price-desc" },
  { name: "In Stock only", value: "in-stock" },
];
