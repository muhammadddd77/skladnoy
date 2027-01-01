"use client";

import { useState } from "react";
import { отправить } from "../../shared/api/send";
import type { Answer, ReturnRequest } from "../../shared/api/types";
import { показатьДеньги } from "../../shared/lib/format";
import Button from "../../shared/ui/Button";
import { разрешитьВозврат, отказатьВВозврате } from "../returns";

export default function ReturnList({ returns }: { returns: ReturnRequest[] }) {
  const [isSending, setIsSending] = useState(false);
  const [errorText, setErrorText] = useState("");

  async function решить(action: Promise<Answer<ReturnRequest>>) {
    setIsSending(true);
    const { error } = await отправить(action);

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
          <p className="row-money">{показатьДеньги(item.sum)}</p>
          <button onClick={() => решить(отказатьВВозврате(item.id))} disabled={isSending} className="button-dark">Отказать</button>
          <Button onClick={() => решить(разрешитьВозврат(item.id))} disabled={isSending}>Разрешить</Button>
        </div>
      ))}
    </>
  );
}
