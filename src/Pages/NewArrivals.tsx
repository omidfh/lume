import BreadCrumb from "../components/BreadCrumb";
import CollectionHeader from "../components/Collection/CollectionHeader";
import SortAndView from "../components/Collection/SortAndView";
import ProductCard from "../components/ProductCard";
import { useState, useMemo } from "react";
import ProductCountAndMore from "../components/Collection/ProductCountAndMore";
import { useGetNewArrivals } from "../hooks/useGetNewArrivals";
import Loading from "../components/Loading";
import DataError from "../components/DataError";
import { useLocation } from "react-router-dom";

export default function NewArrivals() {
  const [activeCols, setActiveCols] = useState(4);

  const {
    data,
    isPending,
    isError,
    error,
    refetch,
    isRefetching,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isPlaceholderData,
  } = useGetNewArrivals(8);

  const visibleProducts = data?.pages.flatMap((page) => page.data) ?? [];
  const shownCount = visibleProducts.length;
  const totalCount = data?.pages[0]?.allItemsLength ?? 0;

  function handleShowMoreProduct() {
    if (!hasNextPage || isPlaceholderData || isFetchingNextPage) {
      return;
    } else {
      fetchNextPage();
    }
  }

  const progress = totalCount > 0 ? (shownCount / totalCount) * 100 : 0;

  // useMemo computes the tile array whenever activeCols changes
  const productViewTile = useMemo(
    () => [
      { value: 4, active: activeCols === 4 },
      { value: 2, active: activeCols === 2 },
    ],
    [activeCols],
  );

  const tileViewHandle = (view: number) => {
    setActiveCols(view);
  };

  // useMemo computes the grid class based on activeCols
  const gridColsClass = useMemo(
    () => (activeCols === 2 ? "md:grid-cols-2" : "md:grid-cols-4"),
    [activeCols],
  );

  const location = useLocation();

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
    <>
      <div className="flex  flex-col gap-8 w-full text-main justify-between items-center py-8">
        <BreadCrumb path={location.pathname} />

        <CollectionHeader />

        <SortAndView
          productAmount={shownCount}
          modalHandler={() => {}}
          tileView={productViewTile}
          tileHandler={tileViewHandle}
        />
        {isPlaceholderData && (
          <p
            role="status"
            className="font-body text-center text-xs md:text-md uppercase tracking-[.2em] text-muted"
          >
            Updating products…
          </p>
        )}

        <div className="w-full flex flex-row gap-4 justify-between">
          <div
            className={` w-full flex flex-row flex-wrap  justify-between md:grid ${gridColsClass} gap-4 `}
          >
            {visibleProducts.map((item) => (
              <ProductCard key={item.id} data={item} />
            ))}
          </div>
        </div>

        {isFetchingNextPage ? (
          <Loading message="loading more products" />
        ) : (
          <ProductCountAndMore
            progress={progress}
            shownCount={shownCount}
            mockDataLength={totalCount}
            handleShowMoreProduct={handleShowMoreProduct}
            disabled={isFetchingNextPage}
          />
        )}
        <div className="h-8 flex md:hidden"></div>
      </div>
    </>
  );
}
