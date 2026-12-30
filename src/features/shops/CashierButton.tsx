"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { send } from "../../shared/api/send";
import type { Cashier, Shop } from "../../shared/api/types";
import { getShops } from "./actions";
import CashierForm from "./CashierForm";

type Props = {
  cashier?: Cashier;
  children: ReactNode;
};

export default function CashierButton({ cashier, children }: Props) {
  const [open, setOpen] = useState(false);
  const [shops, setShops] = useState<Shop[]>([]);

  async function openForm() {
    const { data } = await send(getShops());

    setShops(data || []);
    setOpen(true);
  }

  return (
    <>
      <button onClick={openForm} aria-label={cashier && "Изменить кассира " + cashier.name} className="button-dark">{children}</button>
      {open && <CashierForm cashier={cashier} shops={shops} onClose={() => setOpen(false)} />}
    </>
  );
}
