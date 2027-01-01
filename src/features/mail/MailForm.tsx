import { EnvelopeSimpleIcon, PaperPlaneTiltIcon } from "@phosphor-icons/react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { отправить } from "../../shared/api/send";
import { useToastStore } from "../../shared/lib/toastStore";
import Button from "../../shared/ui/Button";
import Input from "../../shared/ui/Input";
import Modal from "../../shared/ui/Modal";
import TextArea from "../../shared/ui/TextArea";
import { послатьПисьмо } from "./actions";
import { очиститьТекст } from "./cleanText";
import type { MailFile } from "./getFiles";
import { mailSchema } from "./schema";
import type { MailData } from "./schema";

function взятьСсылкуПочты(email: string, subject: string, message: string) {
  return "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(email.trim()) + "&su=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(message);
}

type Props = {
  subject: string;
  text: string;
  file?: MailFile;
  onClose: () => void;
};

export default function MailForm({ subject, text, file, onClose }: Props) {
  const showToast = useToastStore((state) => state.showToast);

  const { register, handleSubmit, control, setError, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(mailSchema),
    defaultValues: { email: "", message: очиститьТекст(text) },
  });

  const { email = "", message = "" } = useWatch({ control });

  async function отправитьПисьмо(form: MailData) {
    const { data, error } = await отправить(послатьПисьмо(form, subject, file));

    if (!data) return setError("root", { message: error });

    showToast("Письмо отправлено", data);
    onClose();
  }

  return (
    <Modal title={subject} onClose={onClose}>
      <form onSubmit={handleSubmit(отправитьПисьмо)} noValidate>
        <Input label="Почта получателя" icon={<EnvelopeSimpleIcon />} type="email" autoComplete="email" placeholder="optovik@gmail.com" error={errors.email?.message} {...register("email")} />
        <TextArea label="Сообщение" rows={8} error={errors.message?.message} {...register("message")} />

        {file && <p className="mb-3 text-sm text-gray">{file.paymentId ? "Квитанция" : "Накладная"} в PDF прикрепится сама.</p>}
        {errors.root && (
          <p role="alert" className="mb-3 text-sm text-error">
            {errors.root.message}. <a href={взятьСсылкуПочты(email, subject, message)} target="_blank" rel="noreferrer" className="link">Открыть письмо в Gmail</a>
          </p>
        )}

        <div className="modal-buttons">
          <button type="button" onClick={onClose} className="button-dark">Закрыть</button>
          <Button disabled={isSubmitting}><PaperPlaneTiltIcon />{isSubmitting ? "Отправляем..." : "Отправить"}</Button>
        </div>
      </form>
    </Modal>
  );
}
