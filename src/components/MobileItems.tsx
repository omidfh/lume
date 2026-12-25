import { GrAppsRounded } from "react-icons/gr";

import { RiHomeLine } from "react-icons/ri";
import { SlBag, SlHeart } from "react-icons/sl";
import { Link } from "react-router-dom";

export default function MobileItems() {
  return (
    <div className="fixed bottom-0 w-full left-0 ">
      <div className="flex flex-row bg-bg2 border-t border-border justify-evenly  py-4  uppercase text-muted">
        <div className="flex flex-col justify-center items-center gap-2">
          <RiHomeLine
            aria-hidden="true"
            focusable="false"
            className="text-[1.4rem]"
          />
          <Link to="/" className="text-[.7rem] tracking-widest font-thin">
            Home
          </Link>
        </div>
        <div className="flex flex-col justify-center items-center gap-2">
          <GrAppsRounded
            aria-hidden="true"
            focusable="false"
            className="text-[1.4rem]"
          />{" "}
          <Link
            to="/collection"
            className="text-[.7rem] tracking-widest font-thin"
          >
            Catalog
          </Link>
        </div>
        <div className="flex flex-col justify-center items-center gap-2">
          <SlHeart
            aria-hidden="true"
            focusable="false"
            className="text-[1.4rem]"
          />
          <Link to="/saved" className="text-[.7rem] tracking-widest font-thin">
            Saved
          </Link>
        </div>
        <div className="flex flex-col justify-center items-center gap-2">
          <SlBag
            aria-hidden="true"
            focusable="false"
            className="text-[1.4rem]"
          />
          <Link to="/bag" className="text-[.7rem] tracking-widest font-thin">
            Bag
          </Link>
        </div>
      </div>
    </div>
  );
}
