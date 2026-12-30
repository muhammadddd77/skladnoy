"use client";

import { useFieldArray, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { send } from "../../shared/api/send";
import type { Product, Shop, Shortage } from "../../shared/api/types";
import { showQty } from "../../shared/lib/format";
import { useToastStore } from "../../shared/lib/toastStore";
import ErrorBox from "../../shared/ui/ErrorBox";
import { ProductSelect } from "../products";
import { postTransfer } from "./actions";
import { countTransfer } from "./countTransfer";
import { transferSchema } from "./schema";
import type { TransferData } from "./schema";
import ShopChoice from "./ShopChoice";
import TransferItems from "./TransferItems";
import TransferTotal from "./TransferTotal";

type Props = {
  shops: Shop[];
  shopsError?: string;
};

export default function Transfer({ shops, shopsError }: Props) {
  const router = useRouter();
  const showToast = useToastStore((state) => state.showToast);

  const { register, control, handleSubmit, setValue, setError, trigger, formState } = useForm({
    mode: "onChange",
    resolver: zodResolver(transferSchema),
    defaultValues: { shopId: "", items: [] },
  });

  const { errors, isSubmitting, isSubmitSuccessful } = formState;
  const { append, remove } = useFieldArray({ control, name: "items" });
  const shopId = useWatch({ control, name: "shopId" });
  const items = useWatch({ control, name: "items" });
  const shop = shops.find((item) => item.id === shopId);

  function chooseShop(id: string) {
    setValue("shopId", id, { shouldValidate: true });
  }

  function addProduct(product: Product) {
    append({ productId: product.id, name: product.name, price: product.retailPrice, warehouseQty: product.warehouseQty, quantity: "" });
  }

  function takeAll(index: number) {
    setValue(`items.${index}.quantity`, String(items[index].warehouseQty), { shouldValidate: true });
  }

  function showShortages(shortages: Shortage[]) {
    items.forEach((item, index) => {
      const shortage = shortages.find((row) => row.productId === item.productId);
      if (shortage) setValue(`items.${index}.warehouseQty`, shortage.available);
    });

    trigger("items");
  }

  async function saveTransfer(form: TransferData) {
    const list = form.items.map((item) => ({ productId: item.productId, quantity: item.quantity }));
    const { data, error, code, details } = await send(postTransfer(form.shopId, list));

    if (code === "INSUFFICIENT_STOCK") showShortages(details as Shortage[]);
    if (!data) return setError("root", { message: error });

    showToast("Товар отправлен", data.recipient.name + ", накладная " + data.number, showQty(countTransfer(items).quantity) + " в магазин");
    router.push("/shipments/" + data.id);
  }

  return (
    <div className="work">
      <div className="work-main">
        <section className="panel">
          <div className="panel-top"><h2>Кому</h2></div>
          {shopsError && <ErrorBox text={shopsError} />}
          {shops.length === 0 && !shopsError && <p className="text-gray">Магазинов пока нет. <Link href="/shops" className="link">Добавить магазин</Link></p>}
          <ShopChoice shops={shops} shopId={shopId} onChoose={chooseShop} />
          {errors.shopId && <p role="alert" className="mt-2 text-sm text-error">{errors.shopId.message}</p>}
        </section>

        <section className="panel">
          <div className="panel-top"><h2>Товары</h2></div>
          {items.length === 0 && <p className={errors.items ? "text-error" : "text-gray"}>Добавьте товар, который везём в магазин.</p>}
          {items.length > 0 && <TransferItems items={items} register={register} errors={errors} onTakeAll={takeAll} onRemove={remove} />}
          <ProductSelect chosen={items.map((item) => item.productId)} onSelect={addProduct} />
        </section>
      </div>

      <TransferTotal items={items} shopName={shop?.name} errorText={errors.root?.message} isSending={isSubmitting} disabled={isSubmitting || isSubmitSuccessful} onSave={handleSubmit(saveTransfer)} />
    </div>
  );
}
