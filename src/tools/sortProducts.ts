import type { Product, Sort } from "../types/product";

export function sortProducts(sortType: Sort, data: Product[]): Product[] {
  if (sortType === "newest") {
    return data.toSorted((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
  if (sortType === "price-asc") {
    return data.toSorted((a, b) => a.price - b.price);
  }
  if (sortType === "price-desc") {
    return data.toSorted((a, b) => b.price - a.price);
  }
  if (sortType === "in-stock") {
    // my own decision
    return data.filter((item) => item.inStock);
  }
  return data;
}
