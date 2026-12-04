import type { ProductFilters } from "../../../api/getData";
import type { ProductSize } from "../../../types/productSizeType";
import { type Dispatch, type SetStateAction } from "react";

interface FilterSizeTypes {
  data: ProductSize[];
  setFilterValues: Dispatch<SetStateAction<ProductFilters>>;
  filterValues: ProductFilters;
}

export default function FilterSize({
  data,
  setFilterValues,
  filterValues,
}: FilterSizeTypes) {
  return (
    <div className="flex w-full flex-row items-center gap-2  overflow-x-auto scroll-smooth  py-4 my-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden text-main">
      {data.map((item) => (
        <button
          key={item.value}
          onClick={() => {
            setFilterValues((previous) => {
              return {
                ...previous,
                size: item.name,
              };
            });
          }}
          className={`border border-border shrink-0 w-[55px] h-[55px] flex flex-col justify-center uppercase text-sm cursor-pointer ${
            filterValues.size?.toLowerCase() === item.name
              ? "bg-surface2 text-main2"
              : "bg-bg2 text-main"
          }`}
        >
          <p>{item.value}</p>
          <p>{item.name}</p>
        </button>
      ))}
    </div>
  );
}
