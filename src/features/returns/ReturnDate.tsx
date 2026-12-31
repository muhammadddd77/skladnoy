"use client";

import { useRouter } from "next/navigation";
import { getToday } from "../../shared/lib/format";

export default function ReturnDate({ date }: { date: string }) {
  const router = useRouter();

  function openDate(newDate: string) {
    if (newDate) router.replace("/pos/returns?date=" + newDate, { scroll: false });
  }

  return (
    <label className="flex items-center gap-2 text-sm text-gray">
      Дата продажи
      <input key={date} type="date" defaultValue={date} max={getToday()} onChange={(event) => openDate(event.target.value)} className="h-11 rounded-xl border border-(--line-strong) bg-(--input) px-3 text-base text-text" />
    </label>
  );
}
