import { ImHeart } from "react-icons/im";
import { SlHeart } from "react-icons/sl";
import type { Product } from "../types/product";
import { useSaved } from "../store/savedStore";
import toast from "react-hot-toast";
import type { MouseEvent } from "react";
import { Link } from "react-router-dom";

interface ProductCardItems {
  data: Product;
  fullWidth?: boolean;
}

export default function ProductCard({
  data,
  fullWidth = false,
}: ProductCardItems) {
  const isSaved = useSaved((state) =>
    state.items.some((item) => item === data.id),
  );
  const addToSaved = useSaved((state) => state.addItem);
  const removeFromSaved = useSaved((state) => state.removeItem);

  function handleAddToSaved(e: MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    if (isSaved) {
      removeFromSaved(data.id);
      toast.success("Item Removed From Saved");
    } else {
      addToSaved(data.id);
      toast.success("Item Added to Saved");
    }
  }

  return (
    <div
      className={`relative min-w-0 ${
        fullWidth ? "w-full" : "w-[47%] md:w-full"
      } max-w-[800px]`}
    >
      <Link
        to={`/collection/${data.id}`}
        className="flex w-full flex-col cursor-pointer hover:opacity-80 gap-2"
      >
        <div className="relative w-full overflow-hidden">
          <img
            loading="lazy"
            src={data.image}
            alt={data.alt}
            className={`${data.inStock === false ? "grayscale" : ""} w-full h-auto aspect-[3/4] object-cover transition-transform duration-300 ease-in-out hover:scale-105`}
          />
          {data.tag && (
            <p className="absolute md:top-2 left-2 bottom-2 text-[.5rem] md:text-[.8rem] px-2 py-1 bg-surface text-main h-fit tracking-wider uppercase">
              {data.tag}
            </p>
          )}

          {!data.inStock && (
            <p className="absolute top-[50%] text-center w-full  text-[1rem] md:text-[3rem] px-2 py-1 bg-surface text-main h-fit tracking-wider uppercase">
              Out of Stock
            </p>
          )}
        </div>
        <div className="flex flex-col">
          <div className="flex flex-row justify-between w-full text-sm md:text-lg">
            <p className="text-main w-[70%] line-clamp-1 font-thin">
              {data.name}
            </p>
            <p className="text-muted font-light">${data.price}</p>
          </div>
          <div className="flex flex-row justify-between text-xs md:text-md ">
            <p className="text-muted line-clamp-1 w-[70%]">
              {data.colorway.replaceAll(" ", " / ")}
            </p>
            <p className="text-muted line-clamp-1">{data.sizeRange}</p>
          </div>
        </div>
      </Link>
      <button
        aria-label={isSaved ? "Remove from saved" : "Save product"}
        aria-pressed={isSaved}
        onClick={(e) => {
          handleAddToSaved(e);
        }}
        className="absolute top-2 right-2 flex h-8 w-8 items-center justify-center bg-surface text-main cursor-pointer md:h-12 md:w-12"
      >
        {isSaved ? (
          <ImHeart
            aria-hidden="true"
            focusable="false"
            className="text-md md:text-xl"
          />
        ) : (
          <SlHeart
            aria-hidden="true"
            focusable="false"
            className="text-md md:text-xl"
          />
        )}
      </button>
    </div>
  );
}
