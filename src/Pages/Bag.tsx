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
import { getSingleProduct } from "../api/getData";
import { useGetInStockItems } from "../hooks/useGetInStockItems";

export default function Bag() {
  const { pathname } = window.location;

  const bagItems = useBag((state) => state.items);
  const removeItemFunction = useBag((state) => state.removeItem);

  const productIds = [...new Set(bagItems.map((item) => item.id))];

  const {
    data: outOfStockIds,
    isPending: isStockPending,
    isError: isStockError,
    error: stockError,
    refetch: refetchStock,
    isRefetching: isStockRefetching,
  } = useGetInStockItems(productIds);

  const productQueries = useQueries({
    queries: productIds.map((id) => ({
      queryKey: ["singleProduct", id],
      queryFn: () => getSingleProduct(id),
    })),
  });

  const isPending = productQueries.some((query) => query.isPending);
  const isError = productQueries.some((query) => query.isError);
  const error = productQueries.find((query) => query.isError)?.error;

  const isRefetching =
    isStockRefetching || productQueries.some((query) => query.isRefetching);

  function refetch() {
    if (isStockError) void refetchStock();
    productQueries.forEach((query) => {
      if (query.isError) void query.refetch();
    });
  }

  const products = productQueries.flatMap((query) =>
    query.data ? [query.data] : [],
  );

  useEffect(() => {
    if (isStockPending || isStockError || !outOfStockIds) return;
    // Read the current store so a repeated effect does not remove items twice.
    const unavailableItems = useBag
      .getState()
      .items.filter((item) => outOfStockIds.includes(item.id));

    if (unavailableItems.length === 0) return;

    unavailableItems.forEach(removeItemFunction);
    toast("Out-of-stock items were removed from your bag.", {
      id: "bag-out-of-stock",
      duration: 5000,
    });
  }, [
    bagItems,
    removeItemFunction,
    outOfStockIds,
    isStockPending,
    isStockError,
  ]);

  const bagCount = bagItems.reduce((acc, cur) => acc + cur.quantity, 0);

  const totalPrice = bagItems.reduce((acc, item) => {
    const product = products.find((mockItem) => mockItem.id === item.id);
    return acc + (product?.price ?? 0) * item.quantity;
  }, 0);

  if (bagItems.length > 0 && (isPending || isStockPending)) {
    return <Loading message="Loading Product Details" />;
  }

  if (bagItems.length > 0 && (isError || isStockError)) {
    return (
      <DataError
        onRetry={refetch}
        isRetrying={isRefetching}
        message={
          stockError?.message ||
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
          <BreadCrumb path={pathname} />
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
