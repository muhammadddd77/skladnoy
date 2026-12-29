import type { ReactNode } from "react";
import type { Product } from "../../shared/api/types";

export default function ProductName({ product, children }: { product: Product; children: ReactNode }) {
  return (
    <div className="product">
      <span className="product-letter" aria-hidden="true">{product.name[0].toUpperCase()}</span>
      <div>
        {children}
        <p className="text-sm text-gray">{product.code}{product.color && ", " + product.color}</p>
      </div>
    </div>
  );
}
