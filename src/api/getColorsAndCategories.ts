import { mockData } from "../fakeData/data";

type ColorsResponse = {
  data: {
    name: string;
    color: string;
    quantity: number;
  }[];
};

type CategoryResponse = {
  data: { name: string; quantity: number }[];
};

///* Colors
export function getColors(type: "colors"): Promise<ColorsResponse> {
  return new Promise((resolve, reject) => {
    const colorMap = new Map<string, ColorsResponse["data"][number]>();
    mockData.forEach((product) => {
      new Set(product.colors).forEach((name) => {
        const existing = colorMap.get(name);
        colorMap.set(name, {
          name,
          color: product.colorCode,
          quantity: (existing?.quantity ?? 0) + 1,
        });
      });
    });
    const filteredData = [...colorMap.values()];
    setTimeout(() => {
      const shouldFail = import.meta.env.DEV && Math.random() < 0.1;
      if (shouldFail) {
        reject(new Error(`Failed to load ${type}`));
        return;
      }

      resolve({ data: filteredData });
    }, 2000);
  });
}

///* Category
export function getCategories(type: "category"): Promise<CategoryResponse> {
  return new Promise((resolve, reject) => {
    const categoryMap = new Map<string, number>();
    mockData.forEach((product) => {
      categoryMap.set(
        product.category,
        (categoryMap.get(product.category) ?? 0) + 1,
      );
    });
    const filteredData = [...categoryMap].map(([name, quantity]) => ({
      name,
      quantity,
    }));
    setTimeout(() => {
      const shouldFail = import.meta.env.DEV && Math.random() < 0.1;
      if (shouldFail) {
        reject(new Error(`Failed to load ${type}`));
        return;
      }

      resolve({ data: filteredData });
    }, 2000);
  });
}
