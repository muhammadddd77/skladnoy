"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { отправить } from "../../shared/api/send";
import type { Product, ProductDetails } from "../../shared/api/types";
import { взятьСегодня, показатьКоличество } from "../../shared/lib/format";
import { написатьЦену } from "../../shared/lib/numbers";
import { useToastStore } from "../../shared/lib/toastStore";
import Button from "../../shared/ui/Button";
import Modal from "../../shared/ui/Modal";
import { создатьПриход } from "../receipts";
import PhotoField from "./PhotoField";
import ProductFields from "./ProductFields";
import ProductNow from "./ProductNow";
import { обновитьТовар, создатьТовар } from "./actions";
import { загрузитьФото } from "./photo";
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
      wholesalePrice: product ? написатьЦену(product.wholesalePrice) : "",
      retailPrice: product ? написатьЦену(product.retailPrice) : "",
    },
  });

  async function сохранитьФото(id: string) {
    if (!newPhoto) return;

    const photoForm = new FormData();
    photoForm.append("photo", newPhoto);

    const { error } = await отправить(загрузитьФото(id, photoForm));
    return error;
  }

  async function сохранитьОстаток(id: string, quantity: number, purchasePrice: number) {
    if (quantity === 0) return;

    const item = { productId: id, quantity, purchasePrice };
    const { error } = await отправить(создатьПриход({ date: взятьСегодня(), items: [item], expenses: [] }));
    return error;
  }

  async function сохранитьТовар({ quantity, purchasePrice, ...fields }: ProductData) {
    const { data, error } = await отправить(savedId ? обновитьТовар(savedId, fields) : создатьТовар(fields));
    if (!data) return setError("root", { message: error });

    setSavedId(data.id);

    const photoError = await сохранитьФото(data.id);
    if (photoError) return setError("root", { message: photoError });

    const stockError = await сохранитьОстаток(data.id, quantity, purchasePrice);
    if (stockError) return setError("root", { message: stockError });

    const text = product ? "Изменения сохранены" : "Товар создан";
    const plus = quantity > 0 ? "+" + показатьКоличество(quantity) + " на склад" : "";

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
      <form onSubmit={handleSubmit(сохранитьТовар)} noValidate autoComplete="off">
        {product && <ProductNow product={product} />}
        <PhotoField photo={photo} onChoose={setNewPhoto} />

        <ProductFields quantityLabel={quantityLabel} hideStock={hideStock} register={register} errors={errors} />

        <p role="alert" className="text-sm text-error">{errors.root?.message}</p>

        <div className="modal-buttons">
          <button type="button" onClick={onClose} className="button-dark">Отмена</button>
          <Button disabled={isSubmitting}>{buttonText}</Button>
        </div>
      </form>
    </Modal>
  );
}
