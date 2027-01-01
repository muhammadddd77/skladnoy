import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { отправить } from "../../shared/api/send";
import type { SaleItem } from "../../shared/api/types";
import { показатьДеньги, показатьКоличество } from "../../shared/lib/format";
import { взятьПлюс } from "../../shared/lib/numbers";
import { useToastStore } from "../../shared/lib/toastStore";
import Button from "../../shared/ui/Button";
import Input from "../../shared/ui/Input";
import Modal from "../../shared/ui/Modal";
import TextArea from "../../shared/ui/TextArea";
import { создатьВозврат } from "./actions";
import { взятьПравилаВозврата } from "./schema";
import type { AskData } from "./schema";

type Props = {
  item: SaleItem;
  onClose: () => void;
};

export default function AskForm({ item, onClose }: Props) {
  const showToast = useToastStore((state) => state.showToast);

  const { register, control, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(взятьПравилаВозврата(item.returnableQty)),
    defaultValues: { quantity: "1", reason: "" },
  });

  const quantity = взятьПлюс(useWatch({ control, name: "quantity" }));

  async function отправитьВозврат(form: AskData) {
    const { data, error, code } = await отправить(создатьВозврат({ saleItemId: item.id, quantity: form.quantity, reason: form.reason }));

    if (code === "VALIDATION_ERROR") return setError("quantity", { message: "Столько вернуть уже нельзя" });
    if (!data && !code) return setError("root", { message: error + ". Запрос мог уйти: сначала посмотрите «Мои запросы»." });
    if (!data) return setError("root", { message: error });

    showToast("Запрос отправлен", data.product.name + ", " + показатьКоличество(data.quantity));
    onClose();
  }

  return (
    <Modal title="Вернуть товар" onClose={onClose}>
      <form onSubmit={handleSubmit(отправитьВозврат)} noValidate autoComplete="off">
        <p className="text-lg font-semibold wrap-anywhere">{item.product.name}</p>
        <p className="mb-4 text-gray">{показатьДеньги(item.price)} за штуку, вернуть можно {показатьКоличество(item.returnableQty)}</p>

        <Input label="Сколько вернуть" inputMode="numeric" error={errors.quantity?.message} {...register("quantity")} />
        <TextArea label="Причина" rows={3} placeholder="Например: сломана ручка" error={errors.reason?.message} {...register("reason")} />

        <p className="flex items-end justify-between gap-3 tabular-nums">Вернуть покупателю<b className="font-title text-2xl leading-8 font-medium">{показатьДеньги(quantity * item.price)}</b></p>
        <p role="alert" className="text-sm text-error not-empty:mt-2">{errors.root?.message}</p>

        <div className="modal-buttons">
          <button type="button" onClick={onClose} className="button-dark">Отмена</button>
          <Button disabled={isSubmitting}>{isSubmitting ? "Отправляем..." : "Отправить владельцу"}</Button>
        </div>
      </form>
    </Modal>
  );
}
