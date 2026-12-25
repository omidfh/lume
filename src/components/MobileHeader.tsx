import logo from "../assets/image.png";
import logoDark from "../assets/imageDark.png";

export default function MobileHeader() {
  return (
    <header className="w-full py-4.5 sm:py-3">
      <div className="flex items-center justify-between">
        {/* //* Menu Icon (Left) */}

        {/* //* Lume Logo (Center) */}
        <div className="flex justify-center items-center flex-1">
          {/* Light Mode Logo */}
          <img
            src={logo}
            alt="Lume"
            className="h-7 sm:h-9 md:h-10 w-auto object-contain dark:hidden"
          />
          {/* Dark Mode Logo */}
          <img
            src={logoDark}
            alt="Lume"
            className="h-7 sm:h-9 md:h-10 w-auto object-contain hidden dark:block"
          />
        </div>
      </div>
    </header>
  );
}
