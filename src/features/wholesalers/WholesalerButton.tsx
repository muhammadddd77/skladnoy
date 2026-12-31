"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import type { Wholesaler } from "../../shared/api/types";
import WholesalerForm from "./WholesalerForm";

type Props = {
  wholesaler?: Wholesaler;
  className: string;
  children: ReactNode;
};

export default function WholesalerButton({ wholesaler, className, children }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)} className={className}>{children}</button>
      {open && <WholesalerForm wholesaler={wholesaler} onClose={() => setOpen(false)} />}
    </>
  );
}
