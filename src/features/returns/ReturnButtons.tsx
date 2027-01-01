"use client";

import { useState } from "react";
import { отправить } from "../../shared/api/send";
import type { ReturnRequest } from "../../shared/api/types";
import { useToastStore } from "../../shared/lib/toastStore";
import Button from "../../shared/ui/Button";
import { разрешитьВозврат, отказатьВВозврате } from "./actions";

export default function ReturnButtons({ item }: { item: ReturnRequest }) {
  const showToast = useToastStore((state) => state.showToast);
  const [isSending, setIsSending] = useState(false);
  const [errorText, setErrorText] = useState("");

  async function решить(isApproved: boolean) {
    setErrorText("");
    setIsSending(true);

    const sendAnswer = isApproved ? разрешитьВозврат : отказатьВВозврате;
    const { data, error, code } = await отправить(sendAnswer(item.id));
    setIsSending(false);

    if (code === "INVALID_STATUS") return showToast("Возврат уже решён", item.product.name);
    if (!data) return setErrorText(error || "");

    if (isApproved) showToast("Возврат разрешён", item.product.name, "+" + item.quantity + " шт");
    else showToast("В возврате отказано", item.product.name);
  }

  return (
    <div>
      <div className="flex gap-2">
        <button onClick={() => решить(false)} disabled={isSending} className="button-dark flex-1 justify-center">Отказать</button>
        <Button onClick={() => решить(true)} disabled={isSending} className="flex-1">Разрешить</Button>
      </div>
      {errorText && <p role="alert" className="mt-2 text-sm text-error">{errorText}</p>}
    </div>
  );
}
