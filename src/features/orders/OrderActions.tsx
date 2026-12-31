"use client";

import { useState } from "react";
import { CheckIcon, TruckIcon } from "@phosphor-icons/react";
import { useRouter } from "next/navigation";
import { send } from "../../shared/api/send";
import type { Answer, OrderDetails } from "../../shared/api/types";
import { showMoney } from "../../shared/lib/format";
import { useToastStore } from "../../shared/lib/toastStore";
import Button from "../../shared/ui/Button";
import Confirm from "../../shared/ui/Confirm";
import { cancelOrder, completeOrder, shipOrder } from "./actions";

export default function OrderActions({ order }: { order: OrderDetails }) {
  const router = useRouter();
  const showToast = useToastStore((state) => state.showToast);
  const [question, setQuestion] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [errorText, setErrorText] = useState("");

  async function change(action: Promise<Answer<OrderDetails>>) {
    setQuestion("");
    setErrorText("");
    setIsSending(true);

    const { data, error, code } = await send(action);
    setIsSending(false);

    if (code === "INVALID_STATUS") {
      router.refresh();
      return setErrorText("Статус уже изменился");
    }

    if (!data) return setErrorText(error || "");

    if (data.status === "SHIPPED") showToast("Заказ отправлен", data.number + ", " + data.wholesaler.name, "Долг +" + showMoney(data.total));
    if (data.status === "COMPLETED") showToast("Заказ завершён", data.number + ", " + data.wholesaler.name);
    if (data.status === "CANCELLED") showToast("Заказ отменён", "Сообщите оптовику");
  }

  return (
    <>
      {errorText && <p role="alert" className="mb-3 text-sm text-error">{errorText}</p>}

      {order.status === "NEW" && (
        <>
          <Button onClick={() => setQuestion("ship")} disabled={isSending}><TruckIcon />Списать и отправить</Button>
          <button onClick={() => setQuestion("cancel")} disabled={isSending} className="button-dark">Отменить заказ</button>
        </>
      )}
      {order.status === "SHIPPED" && <Button onClick={() => change(completeOrder(order.id))} disabled={isSending}><CheckIcon />Завершить</Button>}

      {question === "ship" && <Confirm title="Отправить заказ?" text={"Товар спишется со склада. Долг оптовика вырастет на " + showMoney(order.total) + "."} button="Списать и отправить" onConfirm={() => change(shipOrder(order.id))} onClose={() => setQuestion("")} />}
      {question === "cancel" && <Confirm title="Отменить заказ?" text="Склад и долг не изменятся. Вернуть заказ обратно нельзя." button="Отменить заказ" onConfirm={() => change(cancelOrder(order.id))} onClose={() => setQuestion("")} />}
    </>
  );
}
