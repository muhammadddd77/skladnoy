import { useState } from "react";
import { PackageIcon, PaletteIcon, StackIcon, StorefrontIcon, TruckIcon, UsersIcon } from "@phosphor-icons/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getData } from "../../shared/api/getData";
import type { Product, ProductDetails } from "../../shared/api/types";
import { getErrorText } from "../../shared/lib/errors";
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
  onClose: () => void;
  onSave: (product: Product) => void;
};

function showPrice(price?: number) {
  if (!price) return "";
  return price.toFixed(2).replace(".", ",");
}

export default function ProductForm({ product, onClose, onSave }: Props) {
  const queryClient = useQueryClient();
  const showToast = useToastStore((state) => state.showToast);
  const [saved, setSaved] = useState<Product | undefined>(product);

  const { register, handleSubmit, formState: { errors } } = useForm({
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

  async function saveProduct(data: ProductData) {
    const { quantity, purchasePrice, ...fields } = data;
    let newProduct;

    if (saved) newProduct = await getData(patchProduct(saved.id, fields));
    else newProduct = await getData(postProduct(fields));

    setSaved(newProduct);

    if (quantity > 0) {
      const item = { productId: newProduct.id, quantity, purchasePrice };
      await getData(postReceipt({ date: getToday(), items: [item], expenses: [] }));
    }

    return newProduct;
  }

  function finish(newProduct: Product, data: ProductData) {
    const title = product ? "Изменения сохранены" : "Товар создан";
    const plus = data.quantity > 0 ? "+" + showQty(data.quantity) + " на склад" : "";

    showToast(title, newProduct.name, plus);
    onSave(newProduct);
  }

  const mutation = useMutation({
    mutationFn: saveProduct,
    onSuccess: finish,
    onSettled: () => queryClient.invalidateQueries(),
  });

  let title = "Новый товар";
  let quantityLabel = "Количество, шт";

  if (product) {
    title = "Изменить товар";
    quantityLabel = "Добавить на склад, шт";
  }

  return (
    <Modal title={title} onClose={onClose}>
      <form onSubmit={handleSubmit((data) => mutation.mutate(data))} noValidate autoComplete="off">
        {product && <ProductNow product={product} />}

        <div className="two">
          <Input label="Название" icon={<PackageIcon />} placeholder="Термос 1 л" error={errors.name?.message} {...register("name")} />
          <Input label="Цвет, если есть" icon={<PaletteIcon />} placeholder="синий" error={errors.color?.message} {...register("color")} />
          <Input label={quantityLabel} icon={<StackIcon />} placeholder="0" inputMode="numeric" error={errors.quantity?.message} {...register("quantity")} />
          <Input label="Цена закупки, $" icon={<TruckIcon />} placeholder="0,00" inputMode="decimal" error={errors.purchasePrice?.message} {...register("purchasePrice")} />
          <Input label="Цена для оптовика, $" icon={<UsersIcon />} placeholder="0,00" inputMode="decimal" error={errors.wholesalePrice?.message} {...register("wholesalePrice")} />
          <Input label="Цена для магазина, $" icon={<StorefrontIcon />} placeholder="0,00" inputMode="decimal" error={errors.retailPrice?.message} {...register("retailPrice")} />
        </div>

        <p role="alert" className="text-sm text-error">{mutation.isError && getErrorText(mutation.error)}</p>

        <div className="modal-buttons">
          <button type="button" onClick={onClose} className="button-dark">Отмена</button>
          <Button disabled={mutation.isPending}>{mutation.isPending ? "Сохраняем..." : "Сохранить товар"}</Button>
        </div>
      </form>
    </Modal>
  );
}
