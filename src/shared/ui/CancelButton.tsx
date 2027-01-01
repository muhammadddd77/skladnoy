import { useState } from "react";
import { useRouter } from "next/navigation";
import Confirm from "./Confirm";

export default function CancelButton({ ask }: { ask: boolean }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  function уйти() {
    router.push("/products");
  }

  function отменить() {
    if (ask) setOpen(true);
    else уйти();
  }

  return (
    <>
      <button type="button" onClick={отменить} className="button-dark">Отмена</button>
      {open && <Confirm title="Выйти без сохранения?" text="Товары и числа, которые вы ввели, пропадут." button="Выйти" onConfirm={уйти} onClose={() => setOpen(false)} />}
    </>
  );
}
