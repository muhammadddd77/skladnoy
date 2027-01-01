"use client";

import { useState } from "react";
import { CalendarBlankIcon, PackageIcon } from "@phosphor-icons/react";
import { useFieldArray, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { отправить } from "../../shared/api/send";
import type { Product } from "../../shared/api/types";
import { взятьСегодня, показатьКоличество } from "../../shared/lib/format";
import { useToastStore } from "../../shared/lib/toastStore";
import Hall from "../../shared/ui/Hall";
import { ProductForm, ProductSelect } from "../products";
import { создатьПриход } from "./actions";
import { посчитатьПартии, посчитатьПриход } from "./countReceipt";
import ReceiptExpenses from "./ReceiptExpenses";
import ReceiptItems from "./ReceiptItems";
import ReceiptTotal from "./ReceiptTotal";
import { receiptSchema } from "./schema";
import type { ReceiptData } from "./schema";

export default function NewReceipt() {
  const router = useRouter();
  const showToast = useToastStore((state) => state.showToast);
  const [open, setOpen] = useState(false);

  const { register, control, handleSubmit, setError, formState: { errors, isSubmitting, isSubmitSuccessful } } = useForm({
    resolver: zodResolver(receiptSchema),
    defaultValues: { date: взятьСегодня(), items: [], expenses: [{ name: "", amount: "" }] },
  });

  const { append, remove } = useFieldArray({ control, name: "items" });
  const items = useWatch({ control, name: "items" });
  const expenses = useWatch({ control, name: "expenses" });
  const { quantity, share } = посчитатьПриход(items, expenses);

  function добавитьТовар(product: Product) {
    append({ productId: product.id, name: product.name, warehouseQty: product.warehouseQty, quantity: "", purchasePrice: "" });
    setOpen(false);
  }

  async function сохранитьПриход(form: ReceiptData) {
    const items = form.items.map((item) => ({ productId: item.productId, quantity: item.quantity, purchasePrice: item.purchasePrice }));
    const expenses = form.expenses.filter((item) => item.amount > 0);
    const { data, error } = await отправить(создатьПриход({ date: form.date, items, expenses }));

    if (!data) return setError("root", { message: error });

    showToast("Товар принят", "Приход " + data.number, "+" + показатьКоличество(посчитатьПартии(data.batches)) + " на склад");
    router.push("/receipts/" + data.id);
  }

  return (
    <>
      <Hall photo="pallet" quantity={quantity}>
        <div className="mt-auto">
          <h1>Новый приход</h1>
          <p>{quantity > 0 ? "На поддоне " + показатьКоличество(quantity) : "Впишите количество, и коробки лягут на поддон"}</p>
        </div>
        <div>
          <label className="field date-field"><CalendarBlankIcon /><input type="date" max={взятьСегодня()} aria-label="Дата прихода" aria-invalid={Boolean(errors.date)} {...register("date")} /></label>
          {errors.date && <p className="cell-error">{errors.date.message}</p>}
        </div>
      </Hall>

      <div className="work">
        <div className="work-main">
          <section className="panel">
            <div className="panel-top">
              <h2>Товары</h2>
              <button type="button" onClick={() => setOpen(true)} className="button-dark"><PackageIcon />Новый товар</button>
            </div>

            {items.length === 0 && !errors.items && <p className="text-gray">Найдите товар, который приехал, или создайте новый.</p>}
            {items.length === 0 && errors.items && <p role="alert" className="text-error">Добавьте хотя бы один товар</p>}
            {items.length > 0 && <ReceiptItems items={items} share={share} register={register} errors={errors} onRemove={remove} />}

            <ProductSelect chosen={items.map((item) => item.productId)} onSelect={добавитьТовар} />
          </section>

          <ReceiptExpenses control={control} register={register} errors={errors} />
        </div>

        <ReceiptTotal items={items} expenses={expenses} errorText={errors.root?.message} isSending={isSubmitting} disabled={isSubmitting || isSubmitSuccessful} onSave={handleSubmit(сохранитьПриход)} />
      </div>

      {open && <ProductForm hideStock onClose={() => setOpen(false)} onSave={добавитьТовар} />}
    </>
  );
}
