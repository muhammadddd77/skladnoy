"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import type { Product, ProductDetails } from "../../shared/api/types";
import ProductForm from "./ProductForm";

type Props = {
  product?: ProductDetails;
  photo?: string;
  children: ReactNode;
};

export default function ProductButton({ product, photo, children }: Props) {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  function закончить(saved: Product) {
    setOpen(false);
    if (!product) router.push("/products?new=" + saved.id);
  }

  return (
    <>
      <button onClick={() => setOpen(true)} className="button-dark">{children}</button>
      {open && <ProductForm product={product} photo={photo} onClose={() => setOpen(false)} onSave={закончить} />}
    </>
  );
}
