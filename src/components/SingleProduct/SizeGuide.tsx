import { useEffect, useRef, useState } from "react";
import type { Product } from "../../types/product";

type SizeGuideProps = {
  product: Product;
  onClose: () => void;
};

const labels = ["XS", "S", "M", "L", "XL", "XXL"];
// Approximate body measurements in centimetres, not garment dimensions.
const measurements = {
  women: [
    [80, 62, 86], [84, 66, 90], [90, 72, 96],
    [96, 78, 102], [102, 84, 108], [108, 90, 114],
  ],
  men: [
    [86, 72, 88], [92, 78, 94], [98, 84, 100],
    [104, 90, 106], [110, 96, 112], [116, 102, 118],
  ],
};

export default function SizeGuide({ product, onClose }: SizeGuideProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [section, setSection] = useState(
    product.category === "trousers" ? "trousers" : "clothing",
  );
  const [unit, setUnit] = useState<"cm" | "in">("cm");

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const format = (value: number) =>
    unit === "cm" ? value : (value / 2.54).toFixed(1);

  return (
    <dialog
      ref={dialogRef}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      aria-labelledby="size-guide-title"
      aria-describedby="size-guide-description"
      className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto border border-border bg-bg2 p-0 text-main backdrop:bg-black/50 backdrop:backdrop-blur-sm"
    >
      <div className="flex flex-col gap-6 p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="mb-2 font-body text-[10px] uppercase tracking-[.25em] text-muted">LUME / Finding your fit</p>
            <h2 id="size-guide-title" className="font-headline text-3xl sm:text-4xl">Size guide</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close size guide" className="cursor-pointer p-2 text-2xl focus-visible:outline-2">
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <p id="size-guide-description" className="font-body text-sm font-light leading-relaxed text-muted">
          Approximate {product.gender === "women" ? "women’s" : "men’s"} body measurements. These are a general reference, not verified measurements for this piece. Fit varies by style and cut.
        </p>
        <div className="flex flex-wrap items-center justify-between gap-4 font-body text-xs uppercase tracking-widest">
          <div className="flex gap-2" role="group" aria-label="Garment type">
            {["clothing", "trousers"].map((value) => (
              <button key={value} type="button" aria-pressed={section === value} onClick={() => setSection(value)} className={`cursor-pointer border px-4 py-3 ${section === value ? "border-main bg-main text-main2" : "border-border"}`}>
                {value}
              </button>
            ))}
          </div>
          <div className="flex gap-2" role="group" aria-label="Measurement units">
            {(["cm", "in"] as const).map((value) => (
              <button key={value} type="button" aria-pressed={unit === value} onClick={() => setUnit(value)} className={`cursor-pointer px-3 py-2 ${unit === value ? "underline underline-offset-4" : "text-muted"}`}>
                {value}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse whitespace-nowrap text-left font-body text-sm">
            <caption className="sr-only">{section === "clothing" ? "Clothing" : "Trouser"} body measurements in {unit === "cm" ? "centimetres" : "inches"}</caption>
            <thead className="border-y border-border text-xs text-muted">
              <tr>
                <th scope="col" className="px-3 py-3 font-normal">Size</th>
                {section === "clothing" && <th scope="col" className="px-3 py-3 font-normal">{product.gender === "women" ? "Bust" : "Chest"} ({unit})</th>}
                <th scope="col" className="px-3 py-3 font-normal">Waist ({unit})</th>
                <th scope="col" className="px-3 py-3 font-normal">Hip ({unit})</th>
              </tr>
            </thead>
            <tbody>
              {measurements[product.gender].map(([chest, waist, hip], index) => (
                <tr key={labels[index]} className="border-b border-border">
                  <th scope="row" className="px-3 py-3 font-medium">{labels[index]}</th>
                  {section === "clothing" && <td className="px-3 py-3 font-light">{format(chest)}</td>}
                  <td className="px-3 py-3 font-light">{format(waist)}</td>
                  <td className="px-3 py-3 font-light">{format(hip)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="space-y-3 font-body text-sm font-light leading-relaxed text-muted">
          <h3 className="text-xs font-medium uppercase tracking-[.15em] text-main">How to measure</h3>
          <p>Use a soft tape over light clothing. Keep it level and comfortably snug.</p>
          {section === "clothing" && <p><strong className="font-medium text-main">Bust / chest:</strong> Measure around the fullest part.</p>}
          <p><strong className="font-medium text-main">Waist:</strong> Measure around your natural waist, at the narrowest point.</p>
          <p><strong className="font-medium text-main">Hip:</strong> Measure around the fullest part of your hips with feet together.</p>
          {section === "trousers" && <p><strong className="font-medium text-main">Inside leg:</strong> Measure from the crotch to your preferred hem. Length depends on the style; the table does not specify inseam.</p>}
          <p className="border-t border-border pt-4 text-xs">Between sizes? Consider the larger size for a relaxed fit. Available sizes are shown on the product page.</p>
        </div>
      </div>
    </dialog>
  );
}
