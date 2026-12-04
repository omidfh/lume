import type { Size } from "./product";

export interface ProductSize {
  name: Exclude<Size, "">;
  value: number;
  europeValue: number;
}
