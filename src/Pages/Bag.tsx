import BreadCrumb from "../components/BreadCrumb";
import Divider from "../components/Divider";
import BagItem from "../components/BagComponents/BagItem";
import TotalInfo from "../components/BagComponents/TotalInfo";
import { useBag } from "../store/cartStore";
import { useEffect } from "react";
import toast from "react-hot-toast";
import Loading from "../components/Loading";
import DataError from "../components/DataError";
import { useQueries } from "@tanstack/react-query";
import { singleProductOptions } from "../hooks/useGetSingleProduct";
import { NotFoundError } from "../api/getData";
import { useLocation } from "react-router-dom";

export default function Bag() {
  const location = useLocation();

  const bagItems = useBag((state) => state.items);
  const removeItemFunction = useBag((state) => state.removeItem);

  const productIds = [...new Set(bagItems.map((item) => item.id))];

  const productQueries = useQueries({
    queries: productIds.map((id) => singleProductOptions(id)),
  });

  const isPending = productQueries.some((query) => query.isPending);
  const realErrorQuery = productQueries.find(
    (query) => query.isError && !(query.error instanceof NotFoundError),
  );
  const isError = realErrorQuery !== undefined;
  const error = realErrorQuery?.error;

  const isRefetching = productQueries.some((query) => query.isRefetching);

  function refetch() {
    productQueries.forEach((query) => {
      if (query.isError) void query.refetch();
    });
  }

  const products = productQueries.flatMap((query) =>
    query.data ? [query.data] : [],
  );

  const outOfStocks = products
    .filter((product) => product.inStock === false)
    .map((item) => item.id);

  const notFoundIds = productIds.filter(
    (_, index) => productQueries[index].error instanceof NotFoundError,
  );

  const outOfStockKey = outOfStocks.join(",");
  const notFoundIdsKey = notFoundIds.join(",");

  useEffect(() => {
    const unavailableIds = [
      ...outOfStockKey.split(","),
      ...notFoundIdsKey.split(","),
    ];
    const filteredIds = unavailableIds.filter((id) => id !== "");
    if (!filteredIds.length) return;
    // Read the current store so a repeated effect does not remove items twice.
    const unavailableItems = useBag
      .getState()
      .items.filter((item) => filteredIds.includes(item.id));

    if (!unavailableItems.length) return;

    unavailableItems.forEach(removeItemFunction);
    toast("Unavailable items were removed from your bag", {
      id: "bag-unavailable-items",
      duration: 5000,
    });
  }, [removeItemFunction, outOfStockKey, notFoundIdsKey]);

  const bagCount = bagItems.reduce((acc, cur) => acc + cur.quantity, 0);

  const totalPrice = bagItems.reduce((acc, item) => {
    const product = products.find((mockItem) => mockItem.id === item.id);
    return acc + (product?.price ?? 0) * item.quantity;
  }, 0);

  if (bagItems.length > 0 && isPending) {
    return <Loading message="Loading Product Details" />;
  }

  if (bagItems.length > 0 && isError) {
    return (
      <DataError
        onRetry={refetch}
        isRetrying={isRefetching}
        message={
          error?.message ||
          "There is an error with getting bag details please refresh the page or try again later"
        }
      />
    );
  }

  return (
    <>
      <div className="flex flex-col gap-4 text-main font-body tracking-[.2rem]">
        <div className="flex justify-center">
          <BreadCrumb path={location.pathname} />
        </div>
        {!bagItems.length ? (
          <div className="flex justify-center items-center h-[60dvh]">
            <p className=" uppercase text-center text-2xl md:text-[5rem] font-headline">
              Your Bag Is Empty!
            </p>
          </div>
        ) : (
          <>
            <div className="flex justify-between items-center">
              <p className=" uppercase text-2xl md:text-[5rem] font-headline">
                YOUR Bag
              </p>
              <p className="font-body text-xs md:text-lg font-extralight uppercase tracking-[0.1rem] md:tracking-[0.2rem]">
                {bagCount} items
              </p>
            </div>
            <Divider />
            <div className="flex flex-col items-center md:flex-row gap-6">
              <div className="flex flex-col gap-4 w-full">
                {bagItems.map((item) => (
                  <BagItem
                    itemData={item}
                    key={JSON.stringify([item.id, item.color, item.size])}
                  />
                ))}
              </div>

              <TotalInfo totalPrice={totalPrice} />
            </div>
          </>
        )}
      </div>
    </>
  );
}
