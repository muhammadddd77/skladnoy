"use client";

import { useState } from "react";
import { PhoneIcon, UserIcon } from "@phosphor-icons/react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { send } from "../../shared/api/send";
import type { PublicOrder } from "../../shared/api/types";
import { showDate, showMoney, showQty } from "../../shared/lib/format";
import Button from "../../shared/ui/Button";
import Input from "../../shared/ui/Input";
import { postPublicOrder } from "./actions";
import { countOrder } from "./countOrder";
import { getLinkError } from "./getLinkError";
import Good from "./Good";
import OrderSent from "./OrderSent";
import OrderSheet from "./OrderSheet";
import { orderSchema } from "./schema";
import type { OrderData, OrderItem } from "./schema";

type Props = {
  token: string;
  expiresAt: string | null;
  goods: OrderItem[];
};

export default function OrderForm({ token, expiresAt, goods }: Props) {
  const [order, setOrder] = useState<PublicOrder | null>(null);

  const { register, control, handleSubmit, setValue, getValues, setError, clearErrors, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(orderSchema),
    defaultValues: { name: "", phone: "", items: goods },
  });

  const items = useWatch({ control, name: "items" });
  const { lines, quantity, total } = countOrder(items);

  function changeQuantity(index: number, value: string) {
    setValue(`items.${index}.quantity`, value);
    clearErrors("items");
  }

  async function sendOrder(form: OrderData) {
    const list = form.items.filter((item) => item.quantity > 0);

    const { data, error, code } = await send(postPublicOrder(token, {
      name: form.name,
      phone: form.phone,
      items: list.map((item) => ({ productId: item.productId, quantity: item.quantity })),
    }));

    if (!data) return setError("root", { message: getLinkError(error, code) });

    setOrder(data);
    window.scrollTo({ top: 0 });
  }

  if (order) return <OrderSent order={order} name={getValues("name")} phone={getValues("phone")} onRepeat={() => setOrder(null)} />;

  return (
    <form onSubmit={handleSubmit(sendOrder)} noValidate>
      <header className="mb-8 flex min-h-45 flex-col justify-end">
        <h1 className="!max-w-none">Ваш прайс</h1>
        <p>{expiresAt ? "Цены действуют до " + showDate(expiresAt) : "Выберите товары и отправьте заказ, продавец сразу его увидит."}</p>
      </header>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <ul className="grid auto-rows-fr gap-5 sm:grid-cols-2">
          {items.map((item, index) => (
            <Good key={item.productId} item={item} error={errors.items?.[index]?.quantity?.message} field={register(`items.${index}.quantity`)} onChange={(value) => changeQuantity(index, value)} />
          ))}
        </ul>

        <aside id="order" className="scroll-mt-4 lg:sticky lg:top-6">
          <OrderSheet title="Ваш заказ" lines={lines} quantity={quantity} total={total}>
            <Input label="Ваше имя" icon={<UserIcon />} autoComplete="name" error={errors.name?.message} {...register("name")} />
            <Input label="Телефон" icon={<PhoneIcon />} type="tel" autoComplete="tel" placeholder="+992 90 000 00 00" error={errors.phone?.message} {...register("phone")} />
            <p role="alert" className="text-sm text-[#a3341f] not-empty:mb-3">{errors.items?.root?.message || errors.items?.message || errors.root?.message}</p>
            <Button disabled={isSubmitting} className="!h-12 w-full !text-base">{isSubmitting ? "Отправляем..." : "Отправить заказ"}</Button>
          </OrderSheet>
        </aside>
      </div>

      {quantity > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-5 flex items-center justify-between gap-4 border-t border-(--line-strong) bg-bg px-4 py-3 tabular-nums transition duration-300 ease-out lg:hidden starting:translate-y-full">
          <p className="text-sm text-gray">{showQty(quantity)}<b className="block text-lg font-semibold text-text">{showMoney(total)}</b></p>
          <a href="#order" className="button !h-11">К заказу</a>
        </div>
      )}
    </form>
  );
}
