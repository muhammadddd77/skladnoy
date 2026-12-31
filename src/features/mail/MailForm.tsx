import { useState } from "react";
import { EnvelopeSimpleIcon, PaperPlaneTiltIcon } from "@phosphor-icons/react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { send } from "../../shared/api/send";
import { useToastStore } from "../../shared/lib/toastStore";
import Button from "../../shared/ui/Button";
import Input from "../../shared/ui/Input";
import Modal from "../../shared/ui/Modal";
import TextArea from "../../shared/ui/TextArea";
import { postMail } from "./actions";
import { mailSchema } from "./schema";
import type { MailData } from "./schema";

function getGmailLink(email: string, subject: string, message: string) {
  return "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(email.trim()) + "&su=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(message);
}

type Props = {
  subject: string;
  text: string;
  shipmentId?: string;
  onClose: () => void;
};

export default function MailForm({ subject, text, shipmentId, onClose }: Props) {
  const showToast = useToastStore((state) => state.showToast);
  const [errorText, setErrorText] = useState("");

  const { register, handleSubmit, control, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(mailSchema),
    defaultValues: { email: "", message: text.replace(/[\u202f\u00a0]/g, " ") },
  });

  const { email = "", message = "" } = useWatch({ control });

  async function sendMail(form: MailData) {
    setErrorText("");
    const { data, error } = await send(postMail(form, subject, shipmentId));

    if (!data) return setErrorText(error || "");

    showToast("Письмо отправлено", data);
    onClose();
  }

  return (
    <Modal title={subject} onClose={onClose}>
      <form onSubmit={handleSubmit(sendMail)} noValidate>
        <Input label="Почта получателя" icon={<EnvelopeSimpleIcon />} type="email" autoComplete="email" placeholder="optovik@gmail.com" error={errors.email?.message} {...register("email")} />
        <TextArea label="Сообщение" rows={8} error={errors.message?.message} {...register("message")} />

        {shipmentId && <p className="mb-3 text-sm text-gray">Накладная в PDF прикрепится сама.</p>}
        {errorText && (
          <p role="alert" className="mb-3 text-sm text-error">
            {errorText}. <a href={getGmailLink(email, subject, message)} target="_blank" rel="noreferrer" className="link">Открыть письмо в Gmail</a>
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
