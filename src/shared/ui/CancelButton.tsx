import { useState } from "react";
import { useRouter } from "next/navigation";
import Confirm from "./Confirm";

export default function CancelButton({ ask }: { ask: boolean }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  function leave() {
    router.push("/products");
  }

  function cancel() {
    if (ask) setOpen(true);
    else leave();
  }

  return (
    <>
      <button type="button" onClick={cancel} className="button-dark">Отмена</button>
      {open && <Confirm title="Выйти без сохранения?" text="Товары и числа, которые вы ввели, пропадут." button="Выйти" onConfirm={leave} onClose={() => setOpen(false)} />}
    </>
  );
}
