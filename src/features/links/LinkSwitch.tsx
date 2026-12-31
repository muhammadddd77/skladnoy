"use client";

import { useState } from "react";
import { send } from "../../shared/api/send";
import type { OrderLink } from "../../shared/api/types";
import { useToastStore } from "../../shared/lib/toastStore";
import { patchLink } from "./actions";

export default function LinkSwitch({ link }: { link: OrderLink }) {
  const showToast = useToastStore((state) => state.showToast);
  const [isSending, setIsSending] = useState(false);
  const [errorText, setErrorText] = useState("");
  const isActive = link.status === "ACTIVE";

  async function change() {
    setErrorText("");
    setIsSending(true);

    const { data, error } = await send(patchLink(link.id, !isActive));
    setIsSending(false);

    if (!data) return setErrorText(error || "");
    showToast(isActive ? "Ссылка отключена" : "Ссылка включена", link.wholesaler?.name || "Без имени");
  }

  return (
    <>
      {errorText && <p role="alert" className="self-center text-sm whitespace-normal text-error">{errorText}</p>}
      <button onClick={change} disabled={isSending} className="button-dark">{isActive ? "Отключить" : "Включить"}</button>
    </>
  );
}
