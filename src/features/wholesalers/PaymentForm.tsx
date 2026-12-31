"use client";

import { MoneyIcon } from "@phosphor-icons/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { send } from "../../shared/api/send";
import type { Wholesaler } from "../../shared/api/types";
import { showMoney } from "../../shared/lib/format";
import { useToastStore } from "../../shared/lib/toastStore";
import Button from "../../shared/ui/Button";
import Input from "../../shared/ui/Input";
import { postPayment } from "./actions";
import { paymentSchema } from "./schema";
import type { PaymentData } from "./schema";

export default function PaymentForm({ wholesaler }: { wholesaler: Wholesaler }) {
  const showToast = useToastStore((state) => state.showToast);

  const { register, handleSubmit, reset, setValue, clearErrors, setError, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(paymentSchema),
    defaultValues: { amount: "" },
  });

  function fillDebt() {
    setValue("amount", wholesaler.debt.toFixed(2).replace(".", ","));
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
    reset();
  }

  return (
    <form onSubmit={handleSubmit(savePayment)} noValidate autoComplete="off">
      <Input label="Внести оплату, $" icon={<MoneyIcon />} inputMode="decimal" placeholder="0,00" error={errors.amount?.message} {...register("amount")} />
      <button type="button" onClick={fillDebt} className="button-dark mb-2 !h-11 w-full justify-center">Вписать весь долг</button>
      <Button disabled={isSubmitting} className="!h-11 w-full">{isSubmitting ? "Вносим..." : "Внести"}</Button>
    </form>
  );
}
