"use client";

import type { ReactNode } from "react";
import { выйти } from "./actions";

type Props = {
  className?: string;
  children: ReactNode;
};

export default function ExitButton({ className, children }: Props) {
  async function выйтиСейчас() {
    try {
      await выйти();
    } finally {
      window.location.replace("/logout");
    }
  }

  return <button onClick={выйтиСейчас} className={className}>{children}</button>;
}