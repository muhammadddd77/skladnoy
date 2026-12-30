"use client";

import type { ReactNode } from "react";
import { logout } from "./actions";

type Props = {
  className?: string;
  children: ReactNode;
};

export default function ExitButton({ className, children }: Props) {
  async function exit() {
    try {
      await logout();
    } finally {
      window.location.replace("/logout");
    }
  }

  return <button onClick={exit} className={className}>{children}</button>;
}