"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import type { Product, ProductDetails } from "../../shared/api/types";
import ProductForm from "./ProductForm";

type Props = {
  product?: ProductDetails;
  children: ReactNode;
};

export default function ProductButton({ product, children }: Props) {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  function closeForm() {
    setOpen(false);
  }

  function finish(saved: Product) {
    setOpen(false);
    if (!product) router.push("/products?new=" + saved.id);
  }

  return (
    <>
      <button onClick={() => setOpen(true)} className="button-dark">{children}</button>
      {open && <ProductForm product={product} onClose={closeForm} onSave={finish} />}
    </>
  );
}
