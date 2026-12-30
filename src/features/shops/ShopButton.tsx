"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import type { Shop } from "../../shared/api/types";
import ShopForm from "./ShopForm";

type Props = {
  shop?: Shop;
  className: string;
  children: ReactNode;
};

export default function ShopButton({ shop, className, children }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)} aria-label={shop && "Изменить магазин " + shop.name} className={className}>{children}</button>
      {open && <ShopForm shop={shop} onClose={() => setOpen(false)} />}
    </>
  );
}
