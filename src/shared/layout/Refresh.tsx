"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Refresh() {
  const router = useRouter();

  useEffect(() => {
    function обновитьСтраницу() {
      if (!document.hidden) router.refresh();
    }

    document.addEventListener("visibilitychange", обновитьСтраницу);
    return () => document.removeEventListener("visibilitychange", обновитьСтраницу);
  }, [router]);

  return null;
}
