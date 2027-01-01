"use client";

import { useState } from "react";
import { PhoneIcon, UserIcon } from "@phosphor-icons/react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { отправить } from "../../shared/api/send";
import type { PublicOrder } from "../../shared/api/types";
import { показатьДату, показатьДеньги, показатьКоличество } from "../../shared/lib/format";
import Button from "../../shared/ui/Button";
import Input from "../../shared/ui/Input";
import { создатьЗаказ } from "./actions";
import { посчитатьЗаказ } from "./countOrder";
import { взятьОшибкуСсылки } from "./getLinkError";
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
  const { lines, quantity, total } = посчитатьЗаказ(items);

  function поменятьКоличество(index: number, value: string) {
    setValue(`items.${index}.quantity`, value);
    clearErrors("items");
  }

  async function отправитьЗаказ(form: OrderData) {
    const list = form.items.filter((item) => item.quantity > 0);

    const { data, error, code } = await отправить(создатьЗаказ(token, {
      name: form.name,
      phone: form.phone,
      items: list.map((item) => ({ productId: item.productId, quantity: item.quantity })),
    }));

    if (!data) return setError("root", { message: взятьОшибкуСсылки(error, code) });

    setOrder(data);
    window.scrollTo({ top: 0 });
  }

  if (order) return <OrderSent order={order} name={getValues("name")} phone={getValues("phone")} onRepeat={() => setOrder(null)} />;

  return (
    <form onSubmit={handleSubmit(отправитьЗаказ)} noValidate>
      <header className="order-top">
        <h1>Ваш прайс</h1>
        <p>{expiresAt ? "Цены действуют до " + показатьДату(expiresAt) : "Выберите товары и отправьте заказ, продавец сразу его увидит."}</p>
      </header>

      <div className="order-columns">
        <ul className="grid auto-rows-fr gap-5 sm:grid-cols-2">
          {items.map((item, index) => (
            <Good key={item.productId} item={item} error={errors.items?.[index]?.quantity?.message} field={register(`items.${index}.quantity`)} onChange={(value) => поменятьКоличество(index, value)} />
          ))}
        </ul>

        <aside id="order" className="order-paper">
          <OrderSheet title="Ваш заказ" lines={lines} quantity={quantity} total={total}>
            <Input label="Ваше имя" icon={<UserIcon />} autoComplete="name" error={errors.name?.message} {...register("name")} />
            <Input label="Телефон" icon={<PhoneIcon />} type="tel" autoComplete="tel" placeholder="+992 90 000 00 00" error={errors.phone?.message} {...register("phone")} />
            <p role="alert" className="paper-error">{errors.items?.root?.message || errors.items?.message || errors.root?.message}</p>
            <Button disabled={isSubmitting} className="order-button">{isSubmitting ? "Отправляем..." : "Отправить заказ"}</Button>
          </OrderSheet>
        </aside>
      </div>

      {quantity > 0 && (
        <div className="bottom-bar order-bar">
          <p className="text-sm text-gray">{показатьКоличество(quantity)}<b className="block text-lg font-semibold text-text">{показатьДеньги(total)}</b></p>
          <a href="#order" className="button tall">К заказу</a>
        </div>
      )}
    </form>
  );
}
