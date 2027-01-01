"use client";

import { useState } from "react";
import { отправить } from "../../shared/api/send";
import type { Cashier } from "../../shared/api/types";
import { useToastStore } from "../../shared/lib/toastStore";
import Badge from "../../shared/ui/Badge";
import Confirm from "../../shared/ui/Confirm";
import { обновитьКассира } from "./actions";
import CashierButton from "./CashierButton";

export default function CashierTable({ cashiers }: { cashiers: Cashier[] }) {
  const showToast = useToastStore((state) => state.showToast);
  const [chosen, setChosen] = useState<Cashier | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [errorText, setErrorText] = useState("");

  async function сохранитьДоступ(cashier: Cashier) {
    setChosen(null);
    setErrorText("");
    setIsSaving(true);

    const { data, error } = await отправить(обновитьКассира(cashier.id, { isActive: !cashier.isActive }));

    if (data) showToast(data.isActive ? "Доступ включён" : "Доступ отключён", data.name);
    setErrorText(error || "");
    setIsSaving(false);
  }

  function поменятьДоступ(cashier: Cashier) {
    if (cashier.isActive) setChosen(cashier);
    else сохранитьДоступ(cashier);
  }

  return (
    <>
      {errorText && <p role="alert" className="mb-3 text-error">{errorText}</p>}

      <table className="list">
        <thead>
          <tr>
            <th>Кассир</th>
            <th className="words">Логин</th>
            <th className="words">Магазин</th>
            <th className="words">Доступ</th>
            <th><span className="sr-only">Действия</span></th>
          </tr>
        </thead>
        <tbody>
          {cashiers.map((cashier) => (
            <tr key={cashier.id}>
              <td className="font-medium">{cashier.name}</td>
              <td data-label="Логин" className="words">{cashier.login}</td>
              <td data-label="Магазин" className="words">{cashier.shop.name}</td>
              <td data-label="Доступ" className="words">{cashier.isActive ? <Badge color="green">Может войти</Badge> : <Badge color="red">Отключён</Badge>}</td>
              <td className="wide">
                <div className="list-buttons">
                  <CashierButton cashier={cashier}>Изменить</CashierButton>
                  <button onClick={() => поменятьДоступ(cashier)} disabled={isSaving} className="button-dark">{cashier.isActive ? "Отключить" : "Включить"}</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {chosen && <Confirm title="Отключить кассира?" text={chosen.name + " больше не сможет войти в кассу. Все продажи останутся."} button="Отключить" onConfirm={() => сохранитьДоступ(chosen)} onClose={() => setChosen(null)} />}
    </>
  );
}
