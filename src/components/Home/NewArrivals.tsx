import { IoIosArrowRoundForward } from "react-icons/io";
import ProductCard from "../ProductCard";
import Divider from "../Divider";
import { Link } from "react-router-dom";
import { useGetNewArrivals } from "../../hooks/useGetNewArrivals";
import Loading from "../Loading";
import DataError from "../DataError";

export default function NewArrivals() {
  const { data, isPending, isError, error, refetch, isRefetching } =
    useGetNewArrivals(4);

  if (isPending) {
    return <Loading message="Loading New Arrivals" />;
  }

  if (isError) {
    return (
      <DataError
        onRetry={() => void refetch()}
        isRetrying={isRefetching}
        message={
          error.message ||
          "There is an error with getting the newest product list please refresh the page or try again later"
        }
      />
    );
  }

  return (
    <div className="flex flex-col w-full text-main">
      <div className="flex justify-between items-end">
        <div className="flex flex-col gap-4 w-2/3">
          <p className="font-body font-extralight tracking-[0.3rem] md:tracking-[0.75rem] text-[.5rem] md:text-sm ">
            CURATED SELECTION
          </p>
          <p className="font-headline tracking-[.7rem] text-md md:text-3xl">
            NEW ARRIVALS
          </p>
        </div>
        <Link
          to="/new-arrivals"
          className="flex flex-row gap-2 md:gap-3 font-body items-center"
        >
          <p className="text-xs md:text-[1rem] font-body font-extralight tracking-widest md:tracking-[.5rem] ">
            VIEW ALL
          </p>
          <IoIosArrowRoundForward
            aria-hidden="true"
            focusable="false"
            className="font-normal text-md md:text-2xl"
          />
        </Link>
      </div>
      <Divider />
      <div className=" w-full flex flex-row flex-wrap justify-between md:grid md:grid-cols-4 gap-4">
        {data?.pages.flatMap((page) =>
          page.data.map((item) => <ProductCard key={item.id} data={item} />),
        )}
      </div>
    </div>
  );
}
