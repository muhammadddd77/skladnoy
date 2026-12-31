"use client";

import { useState } from "react";
import { PackageIcon, PaletteIcon, StackIcon, StorefrontIcon, TruckIcon, UsersIcon } from "@phosphor-icons/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { send } from "../../shared/api/send";
import type { Product, ProductDetails } from "../../shared/api/types";
import { getToday, showQty } from "../../shared/lib/format";
import { writePrice } from "../../shared/lib/numbers";
import { useToastStore } from "../../shared/lib/toastStore";
import Button from "../../shared/ui/Button";
import Input from "../../shared/ui/Input";
import Modal from "../../shared/ui/Modal";
import { postReceipt } from "../receipts";
import PhotoField from "./PhotoField";
import ProductNow from "./ProductNow";
import { patchProduct, postProduct } from "./actions";
import { postPhoto } from "./photo";
import { productSchema } from "./schema";
import type { ProductData } from "./schema";

type Props = {
  product?: ProductDetails;
  photo?: string;
  hideStock?: boolean;
  onClose: () => void;
  onSave: (product: Product) => void;
};

export default function ProductForm({ product, photo, hideStock, onClose, onSave }: Props) {
  const showToast = useToastStore((state) => state.showToast);
  const [savedId, setSavedId] = useState(product?.id);
  const [newPhoto, setNewPhoto] = useState<File | null>(null);

  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: product?.name || "",
      color: product?.color || "",
      quantity: "",
      purchasePrice: "",
      wholesalePrice: product ? writePrice(product.wholesalePrice) : "",
      retailPrice: product ? writePrice(product.retailPrice) : "",
    },
  });

  async function savePhoto(id: string) {
    if (!newPhoto) return;

    const photoForm = new FormData();
    photoForm.append("photo", newPhoto);

    const { error } = await send(postPhoto(id, photoForm));
    return error;
  }

  async function saveStock(id: string, quantity: number, purchasePrice: number) {
    if (quantity === 0) return;

    const item = { productId: id, quantity, purchasePrice };
    const { error } = await send(postReceipt({ date: getToday(), items: [item], expenses: [] }));
    return error;
  }

  async function saveProduct({ quantity, purchasePrice, ...fields }: ProductData) {
    const { data, error } = await send(savedId ? patchProduct(savedId, fields) : postProduct(fields));
    if (!data) return setError("root", { message: error });

    setSavedId(data.id);

    const photoError = await savePhoto(data.id);
    if (photoError) return setError("root", { message: photoError });

    const stockError = await saveStock(data.id, quantity, purchasePrice);
    if (stockError) return setError("root", { message: stockError });

    const text = product ? "Изменения сохранены" : "Товар создан";
    const plus = quantity > 0 ? "+" + showQty(quantity) + " на склад" : "";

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
        <PhotoField photo={photo} onChoose={setNewPhoto} />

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
