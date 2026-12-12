import { FaMinus, FaPlus } from "react-icons/fa";
import Divider from "../Divider";
import type { Bag } from "../../types/bag";
import { useBag } from "../../store/cartStore";
import toast from "react-hot-toast";
import { useState } from "react";
import ModalComponent from "../ModalComponent";
import { singleProductOptions } from "../../hooks/useGetSingleProduct";
import Loading from "../Loading";
import DataError from "../DataError";
import { useQuery } from "@tanstack/react-query";

interface ItemData {
  itemData: Bag;
}

export default function BagItem({ itemData }: ItemData) {
  const [modalOpened, setModalOpened] = useState(false);
  const removeItemFunction = useBag((state) => state.removeItem);
  const itemIncrease = useBag((state) => state.addQuantityToItem);
  const itemDecrease = useBag((state) => state.reduceItemQuantity);

  const {
    data: productDetails,
    isPending,
    isError,
    error,
    refetch,
    isRefetching,
  } = useQuery(singleProductOptions(itemData.id));

  function handleRemoveItem() {
    setModalOpened(true);
  }
  function confirmRemoveItem() {
    setModalOpened(false);
    removeItemFunction(itemData);
    toast.success("Item Removed");
  }
  function handleIncreaseItem() {
    itemIncrease(itemData);
    toast.success("Item Quantity Increased");
  }
  function handleDecreaseItem() {
    if (itemData.quantity <= 1) {
      handleRemoveItem();
      return;
    }
    itemDecrease(itemData);
    toast.success("Item Quantity Decreased");
  }

  if (isPending) {
    return <Loading message="Loading Product Details" />;
  }

  if (isError || !productDetails) {
    return (
      <DataError
        onRetry={() => void refetch()}
        isRetrying={isRefetching}
        message={
          error?.message ||
          "There is an error with getting product details please refresh the page or try again later"
        }
      />
    );
  }

  return (
    <>
      <div className="flex flex-col gap-4">
        <div className="flex justify-between gap-2 items-center md:items-start">
          <div className="flex gap-4 md:gap-6">
            <div className="w-[100px] md:w-[200px]">
              <img
                src={productDetails?.image}
                alt={productDetails?.alt}
                className={`${!productDetails?.inStock && "grayscale"} aspect-3/4`}
              />
            </div>
            <div className="flex flex-col items-start gap-4 justify-between text-muted">
              <div className="flex flex-col justify-between gap-4 text-sm md:text-lg">
                <p className=" text-main text-base md:text-xl line-clamp-1">
                  {productDetails?.name}
                </p>

                <div className="flex items-center gap-2">
                  <div
                    style={{ backgroundColor: productDetails?.colorCode }}
                    className={`border border-main w-4 h-4 `}
                  ></div>
                  <p className="text-xs md:text-base">{itemData?.color}</p>
                </div>
                <p className="text-xs md:text-base">SIZE [{itemData?.size}]</p>
                <div className="flex justify-between w-[110px] border border-border gap-2 py-1 px-4">
                  <button
                    aria-label={`Decrease quantity of ${productDetails.name}, size ${itemData.size}, color ${itemData.color}`}
                    onClick={handleDecreaseItem}
                    className="text-center cursor-pointer text-xs md:text-sm"
                  >
                    <FaMinus aria-hidden="true" focusable="false" />
                  </button>
                  <p className="text-md md:text-lg text-main">
                    {itemData.quantity}
                  </p>
                  <button
                    aria-label={`Increase quantity of ${productDetails.name}, size ${itemData.size}, color ${itemData.color}`}
                    onClick={handleIncreaseItem}
                    className="text-center cursor-pointer text-xs md:text-sm"
                  >
                    <FaPlus aria-hidden="true" focusable="false" />
                  </button>
                </div>
              </div>
              <button
                onClick={() => handleRemoveItem()}
                className="underline cursor-pointer underline-offset-4 uppercase text-xs md:text-base"
              >
                Remove
              </button>
            </div>
          </div>
          <div className="flex justify-end text-main text-sm md:text-xl">
            <p>${productDetails?.price}</p>
          </div>
        </div>
        <Divider />
      </div>
      {modalOpened && (
        <ModalComponent close={setModalOpened} isFilter={false}>
          <div className="flex w-full flex-col gap-6 text-main font-body tracking-normal">
            <div className="flex flex-col gap-3">
              <p className="text-[10px] uppercase tracking-[.25rem] text-muted">
                Your bag / Remove item
              </p>
              <h2 className="font-headline text-3xl leading-tight sm:text-4xl">
                A change of mind?
              </h2>
              <p className="text-sm font-light leading-relaxed text-muted">
                Remove this piece from your bag? You can always find it again in
                the collection.
              </p>
            </div>
            {productDetails && (
              <div className="flex items-center gap-4 border-y border-border py-4">
                <img
                  src={productDetails.image}
                  alt={productDetails.alt}
                  className="aspect-3/4 w-16 shrink-0 object-cover"
                />
                <div className="min-w-0 flex flex-col gap-2">
                  <p className="text-sm font-medium">{productDetails.name}</p>
                  <p className="text-[10px] uppercase tracking-[.12rem] text-muted">
                    {itemData.color} / Size {itemData.size}
                  </p>
                  <p className="text-xs font-light text-muted">
                    Quantity: {itemData.quantity}
                  </p>
                </div>
              </div>
            )}
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => setModalOpened(false)}
                className="flex-1 cursor-pointer border border-main bg-main px-4 py-4 text-base uppercase tracking-[.15rem] text-main2 transition-colors duration-200 hover:bg-surface2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-main"
              >
                Keep in bag
              </button>
              <button
                type="button"
                onClick={confirmRemoveItem}
                className="flex-1 cursor-pointer border border-border px-4 py-4 text-base uppercase tracking-[.15rem] transition-colors duration-200 hover:border-main hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-main"
              >
                Remove item
              </button>
            </div>
          </div>
        </ModalComponent>
      )}
    </>
  );
}
