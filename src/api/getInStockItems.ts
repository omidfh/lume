import { mockData } from "../fakeData/data";

export function getInStockItems(ids: string[]): Promise<string[]> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const items = ids.filter((item) =>
        mockData.some(
          (product) => product.id === item && product.inStock === false,
        ),
      );
      const shouldFail = import.meta.env.DEV && Math.random() < 0.1;
      if (shouldFail) {
        reject(new Error("Failed to load products"));
        return;
      }

      resolve(items);
    }, 2000);
  });
}
