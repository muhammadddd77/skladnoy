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
    if (input.current && input.current !== document.activeElement) input.current.value = search;
  }, [search]);

  useEffect(() => {
    return () => clearTimeout(timer.current);
  }, []);

  function changeSearch(text: string) {
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => router.replace(pathname + (text ? "?search=" + encodeURIComponent(text) : ""), { scroll: false }), 300);
  }

  return (
    <label className="field search">
      <MagnifyingGlassIcon />
      <input ref={input} type="search" defaultValue={search} onChange={(event) => changeSearch(event.target.value.trim())} maxLength={100} placeholder={label} aria-label={label} />
    </label>
  );
}
