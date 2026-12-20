import { Link } from "react-router-dom";

export default function FooterMain() {
  return (
    <div className="flex w-full text-main justify-between py-16 uppercase">
      {/* //* Lume Part */}
      <div className="flex flex-col gap-8 w-[30%] ">
        <div className="flex flex-col gap-8">
          <h2 className="font-headline text-5xl tracking-[.6rem]">Lume</h2>
          <p className="font-thin text-md tracking-[.3rem]">
            A luxury design studio dedicated to disciplined tailoring,
            sculptural silhouettes, and unembellished sartorial endurance.
          </p>
        </div>
        <div>
          <p className="font-thin text-sm tracking-[.1rem] normal-case">
            © {new Date().getFullYear()} Omid Fh. All rights reserved.
          </p>
        </div>
      </div>

      {/* //*Collection */}
      <div className="flex flex-col font-thin text-md tracking-[.3rem] gap-3">
        <Link to="/collection" className="font-bold">
          COLLECTION
        </Link>
        <Link to="/collection?categories=outerwear">Outerwear</Link>
        <Link to="/collection?categories=tailoring">Tailored Suiting</Link>
        <Link to="/collection?categories=dresses">Silk & Dresses</Link>
        <Link to="/collection?categories=knitwear">Knitwear</Link>
        <Link to="/collection?categories=trousers">Trousers</Link>
      </div>

      <div className="flex flex-col font-thin text-md tracking-[.3rem] gap-3">
        <Link to="#" className="font-bold">
          ASSISTANCE
        </Link>
        <Link to="#">Client Services</Link>
        <Link to="#">Complimentary Shipping</Link>
        <Link to="#">Returns & Exchanges</Link>
        <Link to="#">Legal & Privacy</Link>
        <Link to="#">Instagram</Link>
      </div>
    </div>
  );
}
