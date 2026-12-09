import { mockData } from "../fakeData/data";
import type { Product } from "../types/product";

export function getSimilarProducts(
  productDetails: Product,
): Promise<Product[]> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const { id, category, gender } = productDetails;
      const productList = [];

      productList.push(
        ...mockData.filter(
          (item) => item.gender === gender && item.category === category,
        ),
      );
      productList.push(...mockData.filter((item) => item.gender === gender));
      productList.push(
        ...mockData.filter((item) => item.category === category),
      );

      const shouldFail = import.meta.env.DEV && Math.random() < 0.1;
      if (shouldFail) {
        reject(new Error("Failed to load products"));
        return;
      }

      const uniqueProducts = [
        ...new Set(productList.filter((item) => item.id !== id)),
      ];

      resolve(uniqueProducts.slice(0, 4));
    }, 2000);
  });
}
