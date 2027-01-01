import type { ProductDetails } from "../../shared/api/types";
import { показатьДеньги, показатьКоличество } from "../../shared/lib/format";

export default function ProductNow({ product }: { product: ProductDetails }) {
  const lastBatch = product.batches[0];

  return (
    <dl className="product-now">
      <div><dt>На складе</dt><dd>{показатьКоличество(product.warehouseQty)}</dd></div>
      <div><dt>В магазине</dt><dd>{показатьКоличество(product.shopsQty)}</dd></div>
      <div><dt>Закупка</dt><dd>{lastBatch ? показатьДеньги(lastBatch.purchasePrice) : "—"}</dd></div>
      <div><dt>Реальная цена</dt><dd>{lastBatch ? показатьДеньги(lastBatch.unitCost) : "—"}</dd></div>
    </dl>
  );
}
