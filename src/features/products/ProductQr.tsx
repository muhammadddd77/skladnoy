import { PrinterIcon } from "@phosphor-icons/react/ssr";
import type { Product } from "../../shared/api/types";
import { getQr } from "../../shared/lib/getQr";

export default function ProductQr({ product }: { product: Product }) {
  const { path, size } = getQr(product.code);

  return (
    <section className="panel flex items-center gap-6 max-md:gap-4">
      <svg viewBox={"0 0 " + size + " " + size} role="img" aria-label={"QR товара " + product.code} shapeRendering="crispEdges" className="size-36 shrink-0 rounded-xl bg-white max-md:size-28">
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
