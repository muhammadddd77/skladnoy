import { MapPinIcon, StorefrontIcon } from "@phosphor-icons/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { отправить } from "../../shared/api/send";
import type { Shop } from "../../shared/api/types";
import { useToastStore } from "../../shared/lib/toastStore";
import Button from "../../shared/ui/Button";
import Input from "../../shared/ui/Input";
import Modal from "../../shared/ui/Modal";
import { обновитьМагазин, создатьМагазин } from "./actions";
import { shopSchema } from "./schema";
import type { ShopData } from "./schema";

type Props = {
  shop?: Shop;
  onClose: () => void;
};

export default function ShopForm({ shop, onClose }: Props) {
  const showToast = useToastStore((state) => state.showToast);

  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(shopSchema),
    defaultValues: { name: shop?.name || "", address: shop?.address || "" },
  });

  async function сохранитьМагазин(form: ShopData) {
    const { data, error } = await отправить(shop ? обновитьМагазин(shop.id, form) : создатьМагазин(form));
    if (!data) return setError("root", { message: error });

    showToast(shop ? "Изменения сохранены" : "Магазин открыт", data.name);
    onClose();
  }

  return (
    <Modal title={shop ? "Изменить магазин" : "Новый магазин"} onClose={onClose}>
      <form onSubmit={handleSubmit(сохранитьМагазин)} noValidate autoComplete="off">
        <Input label="Название" icon={<StorefrontIcon />} placeholder="Магазин «Центр»" error={errors.name?.message} {...register("name")} />
        <Input label="Адрес, если есть" icon={<MapPinIcon />} placeholder="Душанбе, проспект Рудаки" error={errors.address?.message} {...register("address")} />

        <p role="alert" className="text-sm text-error">{errors.root?.message}</p>

        <div className="modal-buttons">
          <button type="button" onClick={onClose} className="button-dark">Отмена</button>
          <Button disabled={isSubmitting}>{isSubmitting ? "Сохраняем..." : "Сохранить магазин"}</Button>
        </div>
      </form>
    </Modal>
  );
}
