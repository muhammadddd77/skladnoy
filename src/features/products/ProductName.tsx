import type { ReactNode } from "react";
import type { Product } from "../../shared/api/types";

type Props = {
  product: Product;
  children: ReactNode;
};

export default function ProductName({ product, children }: Props) {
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
