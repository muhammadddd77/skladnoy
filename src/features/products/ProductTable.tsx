import Link from "next/link";
import type { Product } from "../../shared/api/types";
import { показатьДеньги, показатьКоличество } from "../../shared/lib/format";
import ProductName from "./ProductName";
import ProductStock from "./ProductStock";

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
            <td data-label="На складе"><ProductStock quantity={product.warehouseQty} /></td>
            <td data-label="В магазине">{показатьКоличество(product.shopsQty)}</td>
            <td data-label="Реальная цена">{product.lastUnitCost ? показатьДеньги(product.lastUnitCost) : "—"}</td>
            <td data-label="Для оптовика">{показатьДеньги(product.wholesalePrice)}</td>
            <td data-label="Для магазина">{показатьДеньги(product.retailPrice)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
