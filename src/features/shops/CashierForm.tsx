import { IdentificationCardIcon, StorefrontIcon, UserIcon } from "@phosphor-icons/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { отправить } from "../../shared/api/send";
import type { Cashier, Shop } from "../../shared/api/types";
import { useToastStore } from "../../shared/lib/toastStore";
import Button from "../../shared/ui/Button";
import Input from "../../shared/ui/Input";
import Modal from "../../shared/ui/Modal";
import PasswordInput from "../../shared/ui/PasswordInput";
import Select from "../../shared/ui/Select";
import { обновитьКассира, создатьКассира } from "./actions";
import { cashierEditSchema, cashierSchema } from "./schema";
import type { CashierData } from "./schema";

type Props = {
  cashier?: Cashier;
  shops: Shop[];
  onClose: () => void;
};

export default function CashierForm({ cashier, shops, onClose }: Props) {
  const showToast = useToastStore((state) => state.showToast);

  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm<CashierData>({
    resolver: zodResolver(cashier ? cashierEditSchema : cashierSchema),
    defaultValues: { name: cashier?.name || "", login: cashier?.login || "", password: "", shopId: cashier?.shop.id || "" },
  });

  function отправитьКассира({ name, login, password, shopId }: CashierData) {
    if (!cashier) return создатьКассира({ name, login, password, shopId });
    if (!password) return обновитьКассира(cashier.id, { name, shopId });
    return обновитьКассира(cashier.id, { name, shopId, password });
  }

  async function сохранитьКассира(form: CashierData) {
    const { data, error, code } = await отправить(отправитьКассира(form));

    if (code === "CONFLICT") return setError("login", { message: "Такой логин уже занят" }, { shouldFocus: true });
    if (!data) return setError("root", { message: error });

    showToast(cashier ? "Изменения сохранены" : "Кассир добавлен", data.name + ", " + data.shop.name);
    onClose();
  }

  let title = "Новый кассир";
  let passwordLabel = "Пароль";
  let buttonText = "Сохранить кассира";

  if (cashier) {
    title = "Изменить кассира";
    passwordLabel = "Новый пароль, если нужен";
  }

  if (isSubmitting) buttonText = "Сохраняем...";

  return (
    <Modal title={title} onClose={onClose}>
      <form onSubmit={handleSubmit(сохранитьКассира)} noValidate autoComplete="off">
        <div className="two">
          <Input label="Имя" icon={<UserIcon />} placeholder="Мадина Рахимова" error={errors.name?.message} {...register("name")} />
          <Select label="Магазин" icon={<StorefrontIcon />} error={errors.shopId?.message} {...register("shopId")}>
            <option value="">Выберите магазин</option>
            {shops.map((shop) => <option key={shop.id} value={shop.id}>{shop.name}</option>)}
          </Select>
          <Input label="Логин" icon={<IdentificationCardIcon />} placeholder="kassa3" autoCapitalize="none" readOnly={Boolean(cashier)} error={errors.login?.message} {...register("login")} />
          <PasswordInput label={passwordLabel} autoComplete="new-password" error={errors.password?.message} {...register("password")} />
        </div>

        {cashier && <p className="text-sm text-gray">Логин изменить нельзя. Если пароль пустой, останется старый.</p>}
        <p role="alert" className="text-sm text-error">{errors.root?.message}</p>

        <div className="modal-buttons">
          <button type="button" onClick={onClose} className="button-dark">Отмена</button>
          <Button disabled={isSubmitting}>{buttonText}</Button>
        </div>
      </form>
    </Modal>
  );
}
