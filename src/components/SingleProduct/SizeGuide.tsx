import type { Product } from "../../types/product";
import ModalComponent from "../ModalComponent";

interface SizeGuideItems {
  product: Product;
  onClose: () => void;
}

const sizes = ["XS", "S", "M", "L", "XL", "XXL"];
const measurements = {
  women: [
    { chest: 80, waist: 62, hip: 86 },
    { chest: 84, waist: 66, hip: 90 },
    { chest: 90, waist: 72, hip: 96 },
    { chest: 96, waist: 78, hip: 102 },
    { chest: 102, waist: 84, hip: 108 },
    { chest: 108, waist: 90, hip: 114 },
  ],
  men: [
    { chest: 86, waist: 72, hip: 88 },
    { chest: 92, waist: 78, hip: 94 },
    { chest: 98, waist: 84, hip: 100 },
    { chest: 104, waist: 90, hip: 106 },
    { chest: 110, waist: 96, hip: 112 },
    { chest: 116, waist: 102, hip: 118 },
  ],
};

export default function SizeGuide({ product, onClose }: SizeGuideItems) {
  const sizeData = measurements[product.gender];

  return (
    <ModalComponent close={onClose} isFilter={false}>
      <div className="flex flex-col gap-6 w-full text-main font-body tracking-normal">
        <p className="font-headline text-2xl uppercase">Size Guide</p>
        <p className="text-sm font-light text-muted">
          {product.gender === "women" ? "Women" : "Men"} / Body measurements in cm.
          Measurements are approximate and fit may vary by product.
        </p>

        {["Clothing", "Trousers"].map((section) => (
          <div key={section} className="flex flex-col gap-3">
            <h2 className="uppercase text-sm tracking-[.2rem]">{section}</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-center">
                <caption className="sr-only">{section} size guide in centimetres</caption>
                <thead>
                  <tr className="border-b border-border text-muted">
                    <th scope="col" className="py-3 font-normal">Size</th>
                    {section === "Clothing" && (
                      <th scope="col" className="py-3 font-normal">
                        {product.gender === "women" ? "Bust" : "Chest"}
                      </th>
                    )}
                    <th scope="col" className="py-3 font-normal">Waist</th>
                    <th scope="col" className="py-3 font-normal">Hip</th>
                  </tr>
                </thead>
                <tbody>
                  {sizeData.map((item, i) => (
                    <tr key={sizes[i]} className="border-b border-border font-light">
                      <th scope="row" className="py-3 font-normal">{sizes[i]}</th>
                      {section === "Clothing" && <td className="py-3">{item.chest}</td>}
                      <td className="py-3">{item.waist}</td>
                      <td className="py-3">{item.hip}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}

        <div className="flex flex-col gap-2 text-sm font-light text-muted">
          <h2 className="uppercase text-main text-sm tracking-[.2rem]">How to measure</h2>
          <p>Chest / Bust: Measure around the fullest part.</p>
          <p>Waist: Measure around your natural waist.</p>
          <p>Hip: Measure around the fullest part with your feet together.</p>
        </div>
      </div>
    </ModalComponent>
  );
}
