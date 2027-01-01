"use client";

import { useState } from "react";
import { MoneyIcon } from "@phosphor-icons/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { отправить } from "../../shared/api/send";
import type { Payment, Wholesaler } from "../../shared/api/types";
import { показатьДеньги } from "../../shared/lib/format";
import { написатьЦену } from "../../shared/lib/numbers";
import { useToastStore } from "../../shared/lib/toastStore";
import Button from "../../shared/ui/Button";
import Input from "../../shared/ui/Input";
import { MailButton, MessageButtons } from "../mail";
import { создатьОплату } from "./actions";
import { взятьСообщениеОбОплате, взятьТекстОплаты } from "./getMailText";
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

  function вписатьДолг() {
    setValue("amount", написатьЦену(wholesaler.debt));
    clearErrors();
  }

  function показатьДолг(debt: number) {
    setError("amount", { message: "Долг только " + показатьДеньги(debt) });
  }

  async function сохранитьОплату(form: PaymentData) {
    if (form.amount > wholesaler.debt) return показатьДолг(wholesaler.debt);

    const { data, error, code, details } = await отправить(создатьОплату(wholesaler.id, form.amount));

    if (code === "PAYMENT_EXCEEDS_DEBT") return показатьДолг((details as { debt: number }).debt);
    if (!data) return setError("amount", { message: error });

    showToast("Оплата внесена", wholesaler.name, "+" + показатьДеньги(data.amount));
    setPayment(data);
    setDebtAfter(Number((wholesaler.debt - data.amount).toFixed(2)));
    reset();
  }

  return (
    <>
      {payment && (
        <div className="mb-5 rounded-xl border border-(--line-strong) p-4">
          <p className="font-medium text-plus">Оплата {показатьДеньги(payment.amount)} внесена</p>
          <p className="mt-1 mb-3 text-sm text-gray">{debtAfter > 0 ? "Осталось " + показатьДеньги(debtAfter) : "Долг закрыт полностью"}</p>
          <MailButton label="Отправить квитанцию" subject="Квитанция об оплате" text={взятьТекстОплаты(wholesaler.name, payment.createdAt, payment.amount, debtAfter)} file={{ paymentId: payment.id, wholesalerId: wholesaler.id }} className="button tall w-full" />
          <div className="wide-buttons">
            <MessageButtons phone={wholesaler.phone} text={взятьСообщениеОбОплате(wholesaler.name, payment.amount, debtAfter)} />
          </div>
        </div>
      )}

      {wholesaler.debt > 0 && (
        <form onSubmit={handleSubmit(сохранитьОплату)} noValidate autoComplete="off">
          <Input label="Внести оплату, $" icon={<MoneyIcon />} inputMode="decimal" placeholder="0,00" error={errors.amount?.message} {...register("amount")} />
          <button type="button" onClick={вписатьДолг} className="button-dark tall mb-2 w-full justify-center">Вписать весь долг</button>
          <Button disabled={isSubmitting} className="tall w-full">{isSubmitting ? "Вносим..." : "Внести"}</Button>
        </form>
      )}
    </>
  );
}
