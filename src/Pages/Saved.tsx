import BreadCrumb from "../components/BreadCrumb";
import { IoIosArrowRoundForward } from "react-icons/io";
import ProductCard from "../components/ProductCard";
import { useSaved } from "../store/savedStore";
import { Link, useLocation } from "react-router-dom";
import { useQueries } from "@tanstack/react-query";
import DataError from "../components/DataError";
import Loading from "../components/Loading";
import { singleProductOptions } from "../hooks/useGetSingleProduct";
import { NotFoundError } from "../api/getData";
import { useEffect } from "react";
import toast from "react-hot-toast";

export default function Saved() {
  const location = useLocation();

  const savedItems = useSaved((state) => state.items);
  const removeItemFunction = useSaved((state) => state.removeItem);

  const productQueries = useQueries({
    queries: savedItems.map((id) => singleProductOptions(id)),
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

  const notFoundIds = savedItems.filter(
    (_, index) => productQueries[index].error instanceof NotFoundError,
  );

  const notFoundIdsKey = notFoundIds.join(",");

  useEffect(() => {
    const unavailableIds = [...notFoundIdsKey.split(",")];
    const filteredIds = unavailableIds.filter((id) => id !== "");
    if (!filteredIds.length) return;

    filteredIds.forEach(removeItemFunction);
    toast("Unavailable items were removed from your Saved list", {
      id: "saved-unavailable",
      duration: 5000,
    });
  }, [removeItemFunction, notFoundIdsKey]);

  if (savedItems.length > 0 && isPending) {
    return <Loading message="Loading Product Details" />;
  }

  if (savedItems.length > 0 && isError) {
    return (
      <DataError
        onRetry={refetch}
        isRetrying={isRefetching}
        message={
          error?.message ||
          "There is an error with getting saved details please refresh the page or try again later"
        }
      />
    );
  }

  return (
    <div className="flex flex-col gap-4 text-main tracking-[.2rem]">
      <div className="flex justify-center">
        <BreadCrumb path={location.pathname} />
      </div>

      <div className="flex justify-between items-center w-full ">
        <div className="flex flex-row md:flex-row  items-center gap-1 ">
          <p className=" uppercase text-2xl md:text-[5rem] font-headline">
            SAVED/
          </p>
          <p className="font-body text-xs md:text-lg font-extralight  tracking-[0.1rem] md:tracking-[0.2rem]">
            {savedItems.length} items
          </p>
        </div>

        <Link
          to="/collection"
          className="flex justify-end cursor-pointer flex-row gap-1 md:gap-3 items-center tracking-[0.1rem] md:tracking-[0.2rem] text-main text-xs  md:text-lg underline underline-offset-3  font-light uppercase"
        >
          <p className="p-0 m-0 line-clamp-1 font-body  font-extralight">
            Continue shopping
          </p>
          <IoIosArrowRoundForward
            aria-hidden="true"
            focusable="false"
            className="hidden md:block text-2xl"
          />
        </Link>
      </div>

      {!savedItems.length ? (
        <div className="flex justify-center items-center h-[60dvh]">
          <p className=" uppercase text-xl md:text-[3rem] text-center font-headline">
            No Items in Saved yet!
          </p>
        </div>
      ) : (
        <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-4">
          {products.map((item) => (
            <div key={item.id} className="min-w-0 flex flex-col gap-4">
              <ProductCard data={item} fullWidth />
              <Link
                to={`/collection/${item.id}`}
                className="text-center backdrop-brightness-130 font-extralight text-xs md:text-base md:w-full  py-4 uppercase cursor-pointer hover:bg-surface2 hover:text-main2 transition-all duration-200 ease-in-out"
              >
                View Product
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
