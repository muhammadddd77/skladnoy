import { PrinterIcon } from "@phosphor-icons/react/ssr";
import type { Product } from "../../shared/api/types";
import { взятьQr } from "../../shared/lib/getQr";

export default function ProductQr({ product }: { product: Product }) {
  const { path, size } = взятьQr(product.code);

  return (
    <section className="panel product-qr">
      <svg viewBox={"0 0 " + size + " " + size} role="img" aria-label={"QR товара " + product.code} shapeRendering="crispEdges">
        <path d={path} fill="#000" />
      </svg>
      <div>
        <h2 className="text-[17px] font-semibold">QR товара</h2>
        <p className="mt-1 mb-4 text-gray">Наклейте его на товар. Кассир наведёт камеру, и товар попадёт в чек.</p>
        <a href={"/products/" + product.id + "/labels"} className="button-dark w-fit"><PrinterIcon />Лист наклеек</a>
      </div>
    </section>
  );
}
