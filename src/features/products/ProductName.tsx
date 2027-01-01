import type { ReactNode } from "react";
import Image from "next/image";
import type { Product } from "../../shared/api/types";
import { взятьФото } from "./photo";

type Props = {
  product: Product;
  children: ReactNode;
};

export default async function ProductName({ product, children }: Props) {
  const photo = await взятьФото(product.id);

  return (
    <div className="product">
      {photo && <Image src={photo} alt="" width={96} height={96} unoptimized className="product-letter object-cover" />}
      {!photo && <span className="product-letter" aria-hidden="true">{product.name[0].toUpperCase()}</span>}
      <div>
        {children}
        <p className="text-sm text-gray">{product.code}{product.color && ", " + product.color}</p>
      </div>
    </div>
  );
}
