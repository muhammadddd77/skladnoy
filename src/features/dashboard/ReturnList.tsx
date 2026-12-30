"use client";

import { useState } from "react";
import { send } from "../../shared/api/send";
import type { Answer, ReturnRequest } from "../../shared/api/types";
import { showMoney } from "../../shared/lib/format";
import Button from "../../shared/ui/Button";
import { approveReturn, rejectReturn } from "../returns";

export default function ReturnList({ returns }: { returns: ReturnRequest[] }) {
  const [isSending, setIsSending] = useState(false);
  const [errorText, setErrorText] = useState("");

  async function decide(action: Promise<Answer<ReturnRequest>>) {
    setIsSending(true);
    const { error } = await send(action);

    setErrorText(error || "");
    setIsSending(false);
  }

  return (
    <>
      {errorText && <p role="alert" className="mb-3 text-error">{errorText}</p>}

      {returns.map((item) => (
        <div key={item.id} className="row">
          <div className="row-name">
            <p>{item.product.name} × {item.quantity}</p>
            <p className="text-sm text-gray">{item.cashier.name}: {item.reason}</p>
          </div>
          <p className="row-money">{showMoney(item.sum)}</p>
          <button onClick={() => decide(rejectReturn(item.id))} disabled={isSending} className="button-dark">Отказать</button>
          <Button onClick={() => decide(approveReturn(item.id))} disabled={isSending}>Разрешить</Button>
        </div>
      ))}
    </>
  );
}
