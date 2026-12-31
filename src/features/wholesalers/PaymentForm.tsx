"use client";

import { useState } from "react";
import { MoneyIcon } from "@phosphor-icons/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { send } from "../../shared/api/send";
import type { Payment, Wholesaler } from "../../shared/api/types";
import { showMoney } from "../../shared/lib/format";
import { writePrice } from "../../shared/lib/numbers";
import { useToastStore } from "../../shared/lib/toastStore";
import Button from "../../shared/ui/Button";
import Input from "../../shared/ui/Input";
import { MailButton, MessageButtons } from "../mail";
import { postPayment } from "./actions";
import { getPaymentMessage, getPaymentText } from "./getMailText";
import { paymentSchema } from "./schema";
import type { PaymentData } from "./schema";

export default function PaymentForm({ wholesaler }: { wholesaler: Wholesaler }) {
  const showToast = useToastStore((state) => state.showToast);

  const [payment, setPayment] = useState<Payment | null>(null);
  const [debtAfter, setDebtAfter] = useState(0);

  const { register, handleSubmit, reset, setValue, clearErrors, setError, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(paymentSchema),
    defaultValues: { amount: "" },
  });

  function fillDebt() {
    setValue("amount", writePrice(wholesaler.debt));
    clearErrors();
  }

  function showDebt(debt: number) {
    setError("amount", { message: "Долг только " + showMoney(debt) });
  }

  async function savePayment(form: PaymentData) {
    if (form.amount > wholesaler.debt) return showDebt(wholesaler.debt);

    const { data, error, code, details } = await send(postPayment(wholesaler.id, form.amount));

    if (code === "PAYMENT_EXCEEDS_DEBT") return showDebt((details as { debt: number }).debt);
    if (!data) return setError("amount", { message: error });

    showToast("Оплата внесена", wholesaler.name, "+" + showMoney(data.amount));
    setPayment(data);
    setDebtAfter(Number((wholesaler.debt - data.amount).toFixed(2)));
    reset();
  }

  return (
    <>
      {payment && (
        <div className="mb-5 rounded-xl border border-(--line-strong) p-4">
          <p className="font-medium text-plus">Оплата {showMoney(payment.amount)} внесена</p>
          <p className="mt-1 mb-3 text-sm text-gray">{debtAfter > 0 ? "Осталось " + showMoney(debtAfter) : "Долг закрыт полностью"}</p>
          <MailButton label="Отправить квитанцию" subject="Квитанция об оплате" text={getPaymentText(wholesaler.name, payment.createdAt, payment.amount, debtAfter)} file={{ paymentId: payment.id, wholesalerId: wholesaler.id }} className="button !h-11 w-full" />
          <div className="mt-2 grid gap-2 [&_a]:!h-11 [&_a]:justify-center">
            <MessageButtons phone={wholesaler.phone} text={getPaymentMessage(wholesaler.name, payment.amount, debtAfter)} />
          </div>
        </div>
      )}

      {wholesaler.debt > 0 && (
        <form onSubmit={handleSubmit(savePayment)} noValidate autoComplete="off">
          <Input label="Внести оплату, $" icon={<MoneyIcon />} inputMode="decimal" placeholder="0,00" error={errors.amount?.message} {...register("amount")} />
          <button type="button" onClick={fillDebt} className="button-dark mb-2 !h-11 w-full justify-center">Вписать весь долг</button>
          <Button disabled={isSubmitting} className="!h-11 w-full">{isSubmitting ? "Вносим..." : "Внести"}</Button>
        </form>
      )}
    </>
  );
}
