"use client";

import { useRouter } from "next/navigation";
import { взятьСегодня } from "../../shared/lib/format";

export default function ReturnDate({ date }: { date: string }) {
  const router = useRouter();

  function открытьДату(newDate: string) {
    if (newDate) router.replace("/pos/returns?date=" + newDate, { scroll: false });
  }

  return (
    <label className="flex items-center gap-2 text-sm text-gray">
      Дата продажи
      <input key={date} type="date" defaultValue={date} max={взятьСегодня()} onChange={(event) => открытьДату(event.target.value)} className="return-date" />
    </label>
  );
}
