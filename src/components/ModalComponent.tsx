import { useEffect } from "react";
import { AiOutlineClose } from "react-icons/ai";

interface ModalComponentItems {
  children: React.ReactNode;
  close: (action: boolean) => void;
  isFilter: boolean;
}

export default function ModalComponent({
  children,
  close,
  isFilter,
}: ModalComponentItems) {
  useEffect(() => {
    function handleEscapePressed(e: KeyboardEvent) {
      if (e.key === "Escape") close(false);
    }
    document.addEventListener("keydown", handleEscapePressed);

    return () => {
      document.removeEventListener("keydown", handleEscapePressed);
    };
  }, [close]);
  return (
    <div
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          close(false);
        }
      }}
      className={`fixed inset-0 z-50 flex ${isFilter && "md:hidden"} items-center justify-center bg-black/50 backdrop-blur-sm p-4 `}
    >
      <div className="w-full max-w-md max-h-[90dvh] overflow-y-auto border border-border bg-bg2 p-6 text-main">
        <div className="flex flex-col gap-4 justify-center">
          <button
            aria-label="Close dialog"
            type="button"
            onClick={() => close(false)}
            className="flex w-full text-lg justify-end"
          >
            <AiOutlineClose aria-hidden="true" focusable="false" />{" "}
          </button>
          {children}
        </div>
      </div>
    </div>
  );
}
