import CollapseDrawer from "../CollapseDrawer";
import { mockData } from "../../fakeData/data";
import Divider from "../Divider";
import FilterItems from "./FilterComponents/FilterItems";
import FilterSize from "./FilterComponents/FilterSize";
import PriceFilter from "./FilterComponents/PriceFilter";
import { productSizes } from "../../tools/ProductSizes";
import type { Prices, Size } from "../../types/product";
import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import type { ProductFilters } from "../../api/getData";
import { normalizeFilters } from "../../tools/normalizeFilters";

export default function FilterProduct({
  closeModal,
}: {
  closeModal: (action: boolean) => void;
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const min = searchParams.get("minPrice");
  const max = searchParams.get("maxPrice");

  const sizeParam = searchParams.get("size");

  const appliedFilters: ProductFilters = {
    categories: searchParams.getAll("categories"),
    colors: searchParams.getAll("colors"),
    size: productSizes.find((item) => item.name === sizeParam)?.name,
    minPrice: min !== null ? Number(min) : undefined,
    maxPrice: max !== null ? Number(max) : undefined,
  };

  const [filterValues, setFilterValues] = useState<ProductFilters>({
    categories: searchParams.getAll("categories") || [],
    colors: searchParams.getAll("colors") || [],
    minPrice: min !== null ? Number(min) : undefined,
    maxPrice: max !== null ? Number(max) : undefined,
    size: (searchParams.get("size") as Size) || "",
  });

  function handleSubmitFilter() {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous);
      next.delete("categories");
      next.delete("colors");
      next.delete("size");
      next.delete("minPrice");
      next.delete("maxPrice");
      filterValues.categories?.forEach((value) =>
        next.append("categories", value),
      );
      filterValues.colors?.forEach((value) => next.append("colors", value));
      if (filterValues.size) next.append("size", filterValues.size);
      if (filterValues.minPrice !== undefined)
        next.append("minPrice", filterValues.minPrice.toString());
      if (filterValues.maxPrice !== undefined)
        next.append("maxPrice", filterValues.maxPrice.toString());
      return next;
    });
    closeModal(false);
  }

  const categories = [...new Set(mockData.map((item) => item.category))];
  const colors = [
    ...new Map(
      mockData.map((item) => [
        item.colors[0],
        { name: item.colors[0], color: item.colorCode },
      ]),
    ).values(),
  ];

  const prices: Prices = ["$200 - $400", "$400 - $600", "$600 +"];
  const filterData = [
    {
      title: "category",
      component: categories.map((item, i) => (
        <FilterItems
          nameValue={"categories"}
          filterValues={filterValues}
          setFilterValues={setFilterValues}
          title={item}
          key={i}
          quantity={mockData.filter((cat) => cat.category === item)}
        />
      )),
    },
    {
      title: "SIZE MATRIX",
      component: (
        <FilterSize
          filterValues={filterValues}
          setFilterValues={setFilterValues}
          data={productSizes}
        />
      ),
    },
    {
      title: "PALETTE",
      component: colors.map((item) => (
        <FilterItems
          nameValue={"colors"}
          filterValues={filterValues}
          setFilterValues={setFilterValues}
          key={item.name}
          title={item.name}
          quantity={mockData.filter((color) => color.colors[0] === item.name)}
        />
      )),
    },
    {
      title: "VALUATION",
      component: prices.map((item, i) => (
        <PriceFilter
          filterValues={filterValues}
          setFilterValues={setFilterValues}
          key={i}
          title={item}
        />
      )),
    },
  ];

  function handleClearFilter() {
    setFilterValues({
      categories: [],
      colors: [],
    });
    setSearchParams({});
  }

  const hasChanges =
    normalizeFilters(filterValues) !== normalizeFilters(appliedFilters);

  const emptyFilters = normalizeFilters({
    categories: [],
    colors: [],
    size: "",
  });

  const filterIsClean =
    normalizeFilters(filterValues) === emptyFilters &&
    normalizeFilters(appliedFilters) === emptyFilters;

  return (
    <div className="w-full backdrop-brightness-105  border border-border flex flex-col p-4 font-thin font-body tracking-[.1rem]">
      <div className=" justify-between border-b border-border pb-4 hidden md:flex">
        <p className="uppercase">Filter</p>
        <button className="uppercase cursor-pointer">Clear ALL</button>
      </div>
      {filterData.map((data, i) => (
        <React.Fragment key={i}>
          <CollapseDrawer mode={"filter"} name={data.title}>
            {data.component}
          </CollapseDrawer>
          <Divider width={80} />
        </React.Fragment>
      ))}
      <div className="flex justify-between ">
        <button
          disabled={!hasChanges}
          onClick={handleSubmitFilter}
          className=" uppercase cursor-pointer w-1/2 disabled:opacity-40 disabled:cursor-not-allowed  border border-main px-4 py-3  tracking-[0.2rem] text-sm  font-light"
        >
          Apply
        </button>
        <button
          disabled={filterIsClean}
          onClick={handleClearFilter}
          className="uppercase disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer w-1/2 px-4 py-3 tracking-[0.2rem] text-sm  font-light"
        >
          Clear All
        </button>
      </div>
    </div>
  );
}
