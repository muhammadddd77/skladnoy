import { PackageIcon, PaletteIcon, StackIcon, StorefrontIcon, TruckIcon, UsersIcon } from "@phosphor-icons/react";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
import Input from "../../shared/ui/Input";
import type { ProductInputs } from "./schema";

type Props = {
  quantityLabel: string;
  hideStock?: boolean;
  register: UseFormRegister<ProductInputs>;
  errors: FieldErrors<ProductInputs>;
};

export default function ProductFields({ quantityLabel, hideStock, register, errors }: Props) {
  return (
    <div className="two">
      <Input label="Название" icon={<PackageIcon />} placeholder="Термос 1 л" error={errors.name?.message} {...register("name")} />
      <Input label="Цвет, если есть" icon={<PaletteIcon />} placeholder="синий" error={errors.color?.message} {...register("color")} />
      {!hideStock && <Input label={quantityLabel} icon={<StackIcon />} placeholder="0" inputMode="numeric" error={errors.quantity?.message} {...register("quantity")} />}
      {!hideStock && <Input label="Цена закупки, $" icon={<TruckIcon />} placeholder="0,00" inputMode="decimal" error={errors.purchasePrice?.message} {...register("purchasePrice")} />}
      <Input label="Цена для оптовика, $" icon={<UsersIcon />} placeholder="0,00" inputMode="decimal" error={errors.wholesalePrice?.message} {...register("wholesalePrice")} />
      <Input label="Цена для магазина, $" icon={<StorefrontIcon />} placeholder="0,00" inputMode="decimal" error={errors.retailPrice?.message} {...register("retailPrice")} />
    </div>
  );
}
