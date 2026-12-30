import Link from "next/link";
import type { Product } from "../../shared/api/types";
import { showMoney, showQty } from "../../shared/lib/format";
import ProductName from "./ProductName";

const few = 20;

type Props = {
  products: Product[];
  newId: string;
};

export default function ProductTable({ products, newId }: Props) {
  return (
    <table className="list product-list">
      <thead>
        <tr>
          <th>Товар</th>
          <th>На складе</th>
          <th>В магазине</th>
          <th>Реальная цена</th>
          <th>Для оптовика</th>
          <th>Для магазина</th>
        </tr>
      </thead>
      <tbody>
        {products.map((product) => (
          <tr key={product.id} className={product.id === newId ? "new" : ""}>
            <td><ProductName product={product}><Link href={"/products/" + product.id} className="product-link">{product.name}</Link></ProductName></td>
            <td data-label="На складе">
              {showQty(product.warehouseQty)}
              {product.warehouseQty === 0 && <span className="nothing">нет</span>}
              {product.warehouseQty > 0 && product.warehouseQty < few && <span className="few">мало</span>}
            </td>
            <td data-label="В магазине">{showQty(product.shopsQty)}</td>
            <td data-label="Реальная цена">{product.lastUnitCost ? showMoney(product.lastUnitCost) : "—"}</td>
            <td data-label="Для оптовика">{showMoney(product.wholesalePrice)}</td>
            <td data-label="Для магазина">{showMoney(product.retailPrice)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
