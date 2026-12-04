import type { Dispatch, SetStateAction } from "react";
import type { ProductFilters } from "../../../api/getData";

export default function PriceFilter({
  title,
  setFilterValues,
  filterValues,
}: {
  title: string;
  setFilterValues: Dispatch<SetStateAction<ProductFilters>>;
  filterValues: ProductFilters;
}) {
  const isSelected =
    `$${filterValues.minPrice} ${filterValues.maxPrice ? "- $" + filterValues.maxPrice : "+"}` ===
    title;

  return (
    <div className="flex flex-col justify-evenly py-1 text-main">
      <div className="flex justify-between items-center">
        <div className="flex gap-3 items-center">
          <input
            onChange={() => {
              setFilterValues((previous) => {
                return {
                  ...previous,
                  minPrice: Number(
                    title
                      .split("$")[1]
                      .replace("-", "")
                      .replace("+", "")
                      .trim(),
                  ),
                  maxPrice:
                    Number(
                      title
                        .split("$")[2]
                        ?.replace("-", "")
                        ?.replace("+", "")
                        ?.trim(),
                    ) || 0,
                };
              });
            }}
            checked={isSelected}
            type="radio"
            id={title}
            name={"price"}
            value={title}
            className=" appearance-none bg-bg2 h-5 w-5 checked:bg-main border border-main"
          />
          <label
            htmlFor={title}
            className="tracking-[.2rem] font-body uppercase text-sm"
          >
            {title}
          </label>
        </div>
      </div>
    </div>
  );
}
