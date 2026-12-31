import { ChatTextIcon, WhatsappLogoIcon } from "@phosphor-icons/react/ssr";
import { getPhoneNumbers } from "../../shared/lib/phone";

type Props = {
  phone: string;
  text: string;
};

export default function MessageButtons({ phone, text }: Props) {
  const number = getPhoneNumbers(phone);
  const message = encodeURIComponent(text.replace(/[\u202f\u00a0]/g, " "));

  return (
    <>
      <a href={"https://wa.me/" + number + "?text=" + message} target="_blank" rel="noreferrer" className="button-dark"><WhatsappLogoIcon />Написать в WhatsApp</a>
      <a href={"sms:+" + number + "?&body=" + message} className="button-dark pointer-fine:!hidden"><ChatTextIcon />Отправить SMS</a>
    </>
  );
}
