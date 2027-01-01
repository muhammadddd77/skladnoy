"use client";

import { useState } from "react";
import type { SaleItem } from "../../shared/api/types";
import AskForm from "./AskForm";

export default function AskButton({ item }: { item: SaleItem }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)} aria-label={"Вернуть: " + item.product.name} className="button-dark tall">Вернуть</button>
      {open && <AskForm item={item} onClose={() => setOpen(false)} />}
    </>
  );
}
