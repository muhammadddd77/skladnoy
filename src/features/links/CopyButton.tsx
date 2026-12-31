"use client";

import { useState } from "react";
import { CheckIcon, CopyIcon } from "@phosphor-icons/react";

type Props = {
  address: string;
  className: string;
};

export default function CopyButton({ address, className }: Props) {
  const [result, setResult] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
      setResult("copied");
      setTimeout(() => setResult(""), 2000);
    } catch {
      setResult("error");
    }
  }

  if (result === "error") return <input readOnly autoFocus value={address} onFocus={(event) => event.target.select()} aria-label="Скопируйте адрес вручную" className="cell !w-full !text-left md:!w-72" />;

  return (
    <button type="button" onClick={copy} className={className}>
      {result ? <CheckIcon /> : <CopyIcon />}
      <span aria-live="polite">{result ? "Скопировано" : "Скопировать"}</span>
    </button>
  );
}
