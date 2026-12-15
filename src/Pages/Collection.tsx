import BreadCrumb from "../components/BreadCrumb";
import CollectionHeader from "../components/Collection/CollectionHeader";
import SortAndView from "../components/Collection/SortAndView";
import FilterProduct from "../components/Collection/FilterProduct";
import ProductCard from "../components/ProductCard";
import { useState, useMemo } from "react";
import ModalComponent from "../components/ModalComponent";
import ProductCountAndMore from "../components/Collection/ProductCountAndMore";
import Loading from "../components/Loading";
import DataError from "../components/DataError";
import { useGetFilteredProducts } from "../hooks/useGetFilteredProducts";
import { useLocation, useSearchParams } from "react-router-dom";

export interface ProductTileView {
  value: number;
  active: boolean;
}

export default function Collection() {
  const [activeCols, setActiveCols] = useState(4);
  const [modalOpened, setModalOpened] = useState(false);
  const [searchParams] = useSearchParams();
  const filterParams = new URLSearchParams(searchParams);
  filterParams.delete("sort");
  const filterKey = filterParams.toString();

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
  } = useGetFilteredProducts(8);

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

  function modalHandler(action: boolean): void {
    setModalOpened(action);
  }

  // useMemo computes the tile array whenever activeCols changes
  const productViewTile: ProductTileView[] = useMemo(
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
    return <Loading message="Loading the collection" />;
  }

  if (isError) {
    return (
      <DataError
        onRetry={() => void refetch()}
        isRetrying={isRefetching}
        message={
          error.message ||
          "There is an error with getting product list please refresh the page or try again later"
        }
      />
    );
  }

  return (
    <>
      <div className="flex  flex-col gap-8 w-full text-main justify-between items-center py-8">
        <BreadCrumb path={location.pathname} />

        <CollectionHeader collectionView="COLLECTION" />

        <SortAndView
          productAmount={shownCount}
          modalHandler={modalHandler}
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
          <div className="w-1/5 max-w-[350px] hidden md:block">
            <FilterProduct key={filterKey} closeModal={modalHandler} />
          </div>
          {!visibleProducts.length ? (
            <div className="w-full flex justify-center items-center">
              <p className="w-full text-center font-headline text-xl md:text-[2rem]">
                There are no Products to show for the moment
              </p>
            </div>
          ) : (
            <div
              className={`md:w-4/5 w-full flex flex-row flex-wrap  justify-between md:grid ${gridColsClass} gap-4 `}
            >
              {visibleProducts.map((item) => (
                <ProductCard key={item.id} data={item} />
              ))}
            </div>
          )}
        </div>

        {isFetchingNextPage ? (
          <Loading message="loading more products" />
        ) : (
          <ProductCountAndMore
            progress={progress}
            shownCount={shownCount}
            mockDataLength={totalCount}
            handleShowMoreProduct={handleShowMoreProduct}
            disabled={isPlaceholderData || isFetchingNextPage}
          />
        )}
      </div>
      {modalOpened && (
        <ModalComponent close={modalHandler} isFilter={true}>
          <FilterProduct key={filterKey} closeModal={modalHandler} />
        </ModalComponent>
      )}
    </>
  );
}
