"use client";

import { useState } from "react";
import { PackageIcon, PaletteIcon, StackIcon, StorefrontIcon, TruckIcon, UsersIcon } from "@phosphor-icons/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { send } from "../../shared/api/send";
import type { Product, ProductDetails } from "../../shared/api/types";
import { getToday, showQty } from "../../shared/lib/format";
import { useToastStore } from "../../shared/lib/toastStore";
import Button from "../../shared/ui/Button";
import Input from "../../shared/ui/Input";
import Modal from "../../shared/ui/Modal";
import { postReceipt } from "../receipts";
import ProductNow from "./ProductNow";
import { patchProduct, postProduct } from "./actions";
import { productSchema } from "./schema";
import type { ProductData } from "./schema";

type Props = {
  product?: ProductDetails;
  hideStock?: boolean;
  onClose: () => void;
  onSave: (product: Product) => void;
};

function showPrice(price?: number) {
  if (!price) return "";
  return price.toFixed(2).replace(".", ",");
}

export default function ProductForm({ product, hideStock, onClose, onSave }: Props) {
  const showToast = useToastStore((state) => state.showToast);
  const [savedId, setSavedId] = useState(product?.id);

  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: product?.name || "",
      color: product?.color || "",
      quantity: "",
      purchasePrice: "",
      wholesalePrice: showPrice(product?.wholesalePrice),
      retailPrice: showPrice(product?.retailPrice),
    },
  });

  async function saveProduct({ quantity, purchasePrice, ...fields }: ProductData) {
    const { data, error } = await send(savedId ? patchProduct(savedId, fields) : postProduct(fields));
    if (!data) return setError("root", { message: error });

    let text = "Товар создан";
    let plus = "";

    setSavedId(data.id);
    if (product) text = "Изменения сохранены";

    if (quantity > 0) {
      const item = { productId: data.id, quantity, purchasePrice };
      const receipt = await send(postReceipt({ date: getToday(), items: [item], expenses: [] }));

      if (!receipt.data) return setError("root", { message: receipt.error });
      plus = "+" + showQty(quantity) + " на склад";
    }

    showToast(text, data.name, plus);
    onSave(data);
  }

  let title = "Новый товар";
  let quantityLabel = "Количество, шт";
  let buttonText = "Сохранить товар";

  if (isSubmitting) buttonText = "Сохраняем...";

  if (product) {
    title = "Изменить товар";
    quantityLabel = "Добавить на склад, шт";
  }

  return (
    <Modal title={title} onClose={onClose}>
      <form onSubmit={handleSubmit(saveProduct)} noValidate autoComplete="off">
        {product && <ProductNow product={product} />}

        <div className="two">
          <Input label="Название" icon={<PackageIcon />} placeholder="Термос 1 л" error={errors.name?.message} {...register("name")} />
          <Input label="Цвет, если есть" icon={<PaletteIcon />} placeholder="синий" error={errors.color?.message} {...register("color")} />
          {!hideStock && <Input label={quantityLabel} icon={<StackIcon />} placeholder="0" inputMode="numeric" error={errors.quantity?.message} {...register("quantity")} />}
          {!hideStock && <Input label="Цена закупки, $" icon={<TruckIcon />} placeholder="0,00" inputMode="decimal" error={errors.purchasePrice?.message} {...register("purchasePrice")} />}
          <Input label="Цена для оптовика, $" icon={<UsersIcon />} placeholder="0,00" inputMode="decimal" error={errors.wholesalePrice?.message} {...register("wholesalePrice")} />
          <Input label="Цена для магазина, $" icon={<StorefrontIcon />} placeholder="0,00" inputMode="decimal" error={errors.retailPrice?.message} {...register("retailPrice")} />
        </div>

        <p role="alert" className="text-sm text-error">{errors.root?.message}</p>

        <div className="modal-buttons">
          <button type="button" onClick={onClose} className="button-dark">Отмена</button>
          <Button disabled={isSubmitting}>{buttonText}</Button>
        </div>
      </form>
    </Modal>
  );
}
