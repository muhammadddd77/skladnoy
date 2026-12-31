"use client";

import { useState } from "react";
import { CalendarBlankIcon, PackageIcon } from "@phosphor-icons/react";
import { useFieldArray, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { send } from "../../shared/api/send";
import type { Product } from "../../shared/api/types";
import { getPlus } from "../../shared/lib/numbers";
import { getToday, showMoney, showPercent, showQty } from "../../shared/lib/format";
import { noConnection } from "../../shared/lib/noConnection";
import { useToastStore } from "../../shared/lib/toastStore";
import Button from "../../shared/ui/Button";
import CancelButton from "../../shared/ui/CancelButton";
import Hall from "../../shared/ui/Hall";
import { ProductForm, ProductSelect } from "../products";
import { postReceipt } from "./actions";
import { countBatches, countReceipt } from "./countReceipt";
import ReceiptExpenses from "./ReceiptExpenses";
import ReceiptItems from "./ReceiptItems";
import { receiptSchema } from "./schema";
import type { ReceiptData } from "./schema";

export default function NewReceipt() {
  const router = useRouter();
  const showToast = useToastStore((state) => state.showToast);
  const [open, setOpen] = useState(false);

  const { register, control, handleSubmit, setError, formState: { errors, isSubmitting, isSubmitSuccessful } } = useForm({
    resolver: zodResolver(receiptSchema),
    defaultValues: { date: getToday(), items: [], expenses: [{ name: "", amount: "" }] },
  });

  const { append, remove } = useFieldArray({ control, name: "items" });
  const items = useWatch({ control, name: "items" });
  const expenses = useWatch({ control, name: "expenses" });
  const { purchase, expense, share, total } = countReceipt(items, expenses);
  const quantity = items.reduce((sum, item) => sum + getPlus(item.quantity), 0);

  function addProduct(product: Product) {
    append({ productId: product.id, name: product.name, warehouseQty: product.warehouseQty, quantity: "", purchasePrice: "" });
    setOpen(false);
  }

  async function saveReceipt(form: ReceiptData) {
    const items = form.items.map(({ productId, quantity, purchasePrice }) => ({ productId, quantity, purchasePrice }));
    const expenses = form.expenses.filter((item) => item.amount > 0);
    const { data, error } = await send(postReceipt({ date: form.date, items, expenses }));

    if (!data) return setError("root", { message: error });

    showToast("Товар принят", "Приход " + data.number, "+" + showQty(countBatches(data.batches)) + " на склад");
    router.push("/receipts/" + data.id);
  }

  const errorText = errors.root?.message;
  let buttonText = "Зафиксировать приход";

  if (errorText) buttonText = "Повторить";
  if (isSubmitting) buttonText = "Сохраняем...";

  return (
    <>
      <Hall photo="pallet" quantity={quantity}>
        <div className="mt-auto">
          <h1>Новый приход</h1>
          <p>{quantity > 0 ? "На поддоне " + showQty(quantity) : "Впишите количество, и коробки лягут на поддон"}</p>
        </div>
        <div>
          <label className="field date-field"><CalendarBlankIcon /><input type="date" max={getToday()} aria-label="Дата прихода" aria-invalid={Boolean(errors.date)} {...register("date")} /></label>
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

            <ProductSelect chosen={items.map((item) => item.productId)} onSelect={addProduct} />
          </section>

          <ReceiptExpenses control={control} register={register} errors={errors} />
        </div>

        <aside className="panel total">
          <h2>Дорога добавила к цене</h2>
          <p className="total-money">{showPercent(share)}</p>

          <dl className="facts">
            <div><dt>Позиций</dt><dd>{items.length}</dd></div>
            <div><dt>Закупка</dt><dd>{showMoney(purchase)}</dd></div>
            <div><dt>Расходы</dt><dd>{showMoney(expense)}</dd></div>
            <div><dt>Себестоимость</dt><dd>{showMoney(total)}</dd></div>
          </dl>

          {errorText && <p role="alert" className="mb-3 text-sm text-error">{errorText}</p>}
          {errorText === noConnection && <p className="mb-3 text-sm">Возможно, приход уже записан. Сначала проверьте <Link href="/receipts" target="_blank" className="text-sand underline">список приходов</Link>.</p>}
          <Button onClick={handleSubmit(saveReceipt)} disabled={isSubmitting || isSubmitSuccessful}>{buttonText}</Button>
          <CancelButton ask={items.length > 0} />
        </aside>
      </div>

      {open && <ProductForm hideStock onClose={() => setOpen(false)} onSave={addProduct} />}
    </>
  );
}
