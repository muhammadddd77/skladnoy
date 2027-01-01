"use client";

import { useEffect, useRef } from "react";
import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function Search({ label }: { label: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const search = params.get("search") || "";
  const input = useRef<HTMLInputElement>(null);
  const timer = useRef(0);

  useEffect(() => {
    if (!input.current) return;
    if (input.current === document.activeElement) return;

    input.current.value = search;
  }, [search]);

  useEffect(() => {
    return () => clearTimeout(timer.current);
  }, []);

  function открытьПоиск(text: string) {
    let address = pathname;
    if (text) address = pathname + "?search=" + encodeURIComponent(text);

    router.replace(address, { scroll: false });
  }

  function поменятьПоиск(text: string) {
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => открытьПоиск(text), 300);
  }

  return (
    <label className="field search">
      <MagnifyingGlassIcon />
      <input ref={input} type="search" defaultValue={search} onChange={(event) => поменятьПоиск(event.target.value.trim())} maxLength={100} placeholder={label} aria-label={label} />
    </label>
  );
}
