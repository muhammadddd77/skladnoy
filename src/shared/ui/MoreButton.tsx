"use client";

import { useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function MoreButton({ pages }: { pages: number }) {
  const router = useRouter();
  const params = useSearchParams();
  const [isLoading, startLoading] = useTransition();

  function загрузитьЕще() {
    const newParams = new URLSearchParams(params);

    newParams.set("pages", String(pages + 1));
    startLoading(() => router.replace("?" + newParams, { scroll: false }));
  }

  return <button onClick={загрузитьЕще} disabled={isLoading} className="button-dark mx-auto mt-5">{isLoading ? "Загружаем..." : "Загрузить ещё"}</button>;
}
