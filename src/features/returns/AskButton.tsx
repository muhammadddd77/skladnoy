"use client";

import { useState } from "react";
import type { Sale } from "../../shared/api/types";
import AskForm from "./AskForm";

export default function AskButton({ item }: { item: Sale["items"][number] }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)} aria-label={"Вернуть: " + item.product.name} className="button-dark !h-11">Вернуть</button>
      {open && <AskForm item={item} onClose={() => setOpen(false)} />}
    </>
  );
}
