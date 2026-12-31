"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Refresh() {
  const router = useRouter();

  useEffect(() => {
    function updatePage() {
      if (!document.hidden) router.refresh();
    }

    document.addEventListener("visibilitychange", updatePage);
    return () => document.removeEventListener("visibilitychange", updatePage);
  }, [router]);

  return null;
}
