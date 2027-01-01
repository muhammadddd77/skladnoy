import { BuildingsIcon, MapPinIcon, PhoneIcon, StorefrontIcon, UserIcon } from "@phosphor-icons/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { отправить } from "../../shared/api/send";
import type { Wholesaler } from "../../shared/api/types";
import { useToastStore } from "../../shared/lib/toastStore";
import Button from "../../shared/ui/Button";
import Input from "../../shared/ui/Input";
import Modal from "../../shared/ui/Modal";
import { обновитьОптовика, создатьОптовика } from "./actions";
import { wholesalerSchema } from "./schema";
import type { WholesalerData } from "./schema";

type Props = {
  wholesaler?: Wholesaler;
  onClose: () => void;
};

export default function WholesalerForm({ wholesaler, onClose }: Props) {
  const showToast = useToastStore((state) => state.showToast);

  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(wholesalerSchema),
    defaultValues: {
      name: wholesaler?.name || "",
      phone: wholesaler?.phone || "",
      shopName: wholesaler?.shopName || "",
      city: wholesaler?.city || "",
      address: wholesaler?.address || "",
    },
  });

  async function сохранитьОптовика(form: WholesalerData) {
    const { data, error, code } = await отправить(wholesaler ? обновитьОптовика(wholesaler.id, form) : создатьОптовика(form));

    if (code === "CONFLICT") return setError("phone", { message: "Этот телефон уже есть у другого" });
    if (!data) return setError("root", { message: error });

    showToast(wholesaler ? "Изменения сохранены" : "Оптовик добавлен", data.name);
    onClose();
  }

  return (
    <Modal title={wholesaler ? "Изменить оптовика" : "Новый оптовик"} onClose={onClose}>
      <form onSubmit={handleSubmit(сохранитьОптовика)} noValidate autoComplete="off">
        <div className="two">
          <Input label="Имя" icon={<UserIcon />} placeholder="Фаррух Саидов" error={errors.name?.message} {...register("name")} />
          <Input label="Телефон" icon={<PhoneIcon />} type="tel" placeholder="+992 90 123 45 67" error={errors.phone?.message} {...register("phone")} />
          <Input label="Магазин, если есть" icon={<StorefrontIcon />} placeholder="Хона-Маркет" error={errors.shopName?.message} {...register("shopName")} />
          <Input label="Город, если есть" icon={<BuildingsIcon />} placeholder="Худжанд" error={errors.city?.message} {...register("city")} />
        </div>
        <Input label="Адрес, если есть" icon={<MapPinIcon />} placeholder="Рынок, ряд 4" error={errors.address?.message} {...register("address")} />

        <p role="alert" className="text-sm text-error">{errors.root?.message}</p>

        <div className="modal-buttons">
          <button type="button" onClick={onClose} className="button-dark">Отмена</button>
          <Button disabled={isSubmitting}>{isSubmitting ? "Сохраняем..." : "Сохранить оптовика"}</Button>
        </div>
      </form>
    </Modal>
  );
}
