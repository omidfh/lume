import { Fragment } from "react";
import { Link } from "react-router-dom";

export type Path = string;

export default function BreadCrumb({ path }: { path: Path }) {
  const pathNames = path.split("/").slice(1);

  return (
    <div className=" text-md md:text-xl  flex gap-2 text-muted font-body tracking-[.2rem] justify-center items-center font-thin ">
      <Link to={"/"}>Home</Link>

      {pathNames.map((item: string, i) => (
        <Fragment key={i}>
          <p>/</p>
          {i === pathNames.length - 1 ? (
            <p className="text-main">{item}</p>
          ) : (
            <Link to={"/" + item}>{item}</Link>
          )}
        </Fragment>
      ))}
    </div>
  );
}
