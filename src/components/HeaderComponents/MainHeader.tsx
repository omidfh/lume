import { SlBag, SlHeart } from "react-icons/sl";
import routes from "../../routes/routes";
import { useBag } from "../../store/cartStore";
import { useSaved } from "../../store/savedStore";
import { Link, useLocation } from "react-router-dom";

export default function MainHeader() {
  const location = useLocation();

  const bagItems = useBag((state) => state.items);
  const savedCount = useSaved((state) => state.items);

  const bagCount = bagItems.reduce((acc, cur) => acc + cur.quantity, 0);

  return (
    <div className="flex justify-between bg-bg-main py-2 text-main w-full h-full items-center ">
      {/* //* Left Part */}
      <div className="flex justify-between gap-6  w-fit items-center font-thin tracking-[.3rem]">
        {routes.map((item) => (
          <div key={item.name}>
            <Link
              to={item.url}
              className={`${
                "/" + location.pathname.split("/")[1] === item.url
                  ? "font-bold "
                  : ""
              } uppercase`}
            >
              {item.name}
            </Link>
          </div>
        ))}
      </div>

      {/* //* Middle Part */}
      <div className="flex flex-col items-center justify-center flex-1 ">
        <div className="flex flex-col justify-center items-center content-center gap-3 tracking-[.3rem]">
          <h2 className="uppercase font-headline text-main text-3xl xl:text-7xl">
            LUME
          </h2>
          <p className="text-muted text-xs text-center">
            HAUTE COUTURE ÉDITIONS
          </p>
        </div>
      </div>

      {/* //* Right Part */}

      <div className="flex w-1/3 justify-between  tracking-[.2rem]">
        <div className="flex w-full justify-evenly gap-2 items-center">
          <Link
            to={
              "/" + location.pathname.split("/")[1] === "/saved"
                ? "#"
                : "/saved"
            }
            className={`${
              "/" + location.pathname.split("/")[1] === "/saved"
                ? "font-bold "
                : ""
            } flex  md:gap-2 cursor-pointer items-center text-muted w-1/3`}
          >
            <SlHeart aria-hidden="true" focusable="false" className="" />
            <p>SAVED [ {savedCount.length} ]</p>
          </Link>
          <Link
            to={"/" + location.pathname.split("/")[1] === "/bag" ? "#" : "/bag"}
            className={`${
              "/" + location.pathname.split("/")[1] === "/bag"
                ? "font-bold "
                : ""
            } flex  md:gap-2 cursor-pointer items-center text-muted w-1/3`}
          >
            <SlBag aria-hidden="true" focusable="false" />
            <p>BAG [ {bagCount} ]</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
