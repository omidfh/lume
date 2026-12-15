import CollapseDrawer from "../CollapseDrawer";
import Divider from "../Divider";
import FilterItems from "./FilterComponents/FilterItems";
import FilterSize from "./FilterComponents/FilterSize";
import PriceFilter from "./FilterComponents/PriceFilter";
import { productSizes } from "../../tools/ProductSizes";
import type { Prices } from "../../types/product";
import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import type { ProductFilters } from "../../api/getData";
import { normalizeFilters } from "../../tools/normalizeFilters";
import {
  useGetCategories,
  useGetColor,
} from "../../hooks/useGetColorOrCategories";
import Loading from "../Loading";
import DataError from "../DataError";
import { isSize } from "../../hooks/useGetFilteredProducts";
import { parsePrice } from "../../tools/parsePrice";

export default function FilterProduct({
  closeModal,
}: {
  closeModal: (action: boolean) => void;
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const min = searchParams.get("minPrice");
  const max = searchParams.get("maxPrice");

  const {
    data: colors,
    isPending: isGettingColors,
    isError,
    error,
    refetch: refetchColors,
    isRefetching: isRefetchingColors,
  } = useGetColor("colors");
  const {
    data: categories,
    isPending: isGettingCategories,
    isError: isError2,
    error: error2,
    refetch: refetchCategories,
    isRefetching: isRefetchingCategories,
  } = useGetCategories("category");

  const sizeParam = searchParams.get("size")?.toUpperCase();
  const size = isSize(sizeParam) ? sizeParam : undefined;

  const appliedFilters: ProductFilters = {
    categories: searchParams.getAll("categories"),
    colors: searchParams.getAll("colors"),
    size: size,
    minPrice: parsePrice(min),
    maxPrice: parsePrice(max),
  };

  const [filterValues, setFilterValues] = useState<ProductFilters>(
    () => appliedFilters,
  );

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

  const prices: Prices = ["$200 - $400", "$400 - $600", "$600 +"];
  const filterData = [
    {
      title: "category",
      component:
        categories?.data?.map((item) => (
          <FilterItems
            nameValue={"categories"}
            filterValues={filterValues}
            setFilterValues={setFilterValues}
            title={item.name}
            key={item.name}
            quantity={item.quantity}
          />
        )) || [],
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
      component: colors?.data?.map((item) => (
        <FilterItems
          nameValue={"colors"}
          filterValues={filterValues}
          setFilterValues={setFilterValues}
          key={item.name}
          title={item.name}
          quantity={item.quantity}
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
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous);
      next.delete("categories");
      next.delete("colors");
      next.delete("size");
      next.delete("minPrice");
      next.delete("maxPrice");
      return next;
    });
    setFilterValues({
      categories: [],
      colors: [],
      size: "",
    });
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

  if (isGettingColors || isGettingCategories)
    return <Loading message="Loading Category & Colors List" />;

  if (isError)
    return (
      <DataError
        onRetry={() => void refetchColors()}
        isRetrying={isRefetchingColors}
        message={
          error?.message || "there is a problem with getting colors list"
        }
      />
    );
  if (isError2)
    return (
      <DataError
        onRetry={() => void refetchCategories()}
        isRetrying={isRefetchingCategories}
        message={
          error2?.message || "there is a problem with getting categories list"
        }
      />
    );

  return (
    <div className="w-full backdrop-brightness-105  border border-border flex flex-col p-4 font-thin font-body tracking-[.1rem]">
      <div className=" justify-between border-b border-border pb-4 hidden md:flex">
        <p className="uppercase">Filters</p>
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
