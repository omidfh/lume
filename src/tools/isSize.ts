import type { Size } from "../types/product";

export function isSize(value: string | undefined): value is Size {
  return (
    value === "XS" ||
    value === "S" ||
    value === "M" ||
    value === "L" ||
    value === "XL" ||
    value === "XXL"
  );
}
