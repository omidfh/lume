import { useLocation, useParams } from "react-router-dom";
import DataError from "../components/DataError";
import Loading from "../components/Loading";
import ImagesComponents from "../components/SingleProduct/ImagesComponents";
import InformationComponents from "../components/SingleProduct/InformationComponents";
import MiddleTextComponent from "../components/SingleProduct/MiddleTextComponent";
import SimilarProducts from "../components/SingleProduct/SimilarProducts";
import { singleProductOptions } from "../hooks/useGetSingleProduct";
import { useQuery } from "@tanstack/react-query";

export default function SingleProduct() {
  const location = useLocation();

  const params = useParams();

  const productId = params.id ?? "";

  const {
    data: productDetails,
    isPending,
    isError,
    error,
    refetch,
    isRefetching,
  } = useQuery(singleProductOptions(productId));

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
    <div className=":flex flex-col gap-12 text-main tracking-[.2rem]">
      <div className="flex flex-col md:flex-row gap-6 justify-between w-full font-body text-main tracking-[.2rem]">
        <ImagesComponents
          productDetails={productDetails}
          pathName={location.pathname}
        />

        <InformationComponents
          productDetails={productDetails}
          pathName={location.pathname}
        />
      </div>
      <MiddleTextComponent />
      <SimilarProducts productDetails={productDetails} />
      <div className="h-12 w-full flex flex-col md:hidden" />
    </div>
  );
}
