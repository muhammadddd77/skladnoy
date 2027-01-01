import { ChatTextIcon, WhatsappLogoIcon } from "@phosphor-icons/react/ssr";
import { взятьЦифрыТелефона } from "../../shared/lib/phone";
import { очиститьТекст } from "./cleanText";

type Props = {
  phone: string;
  text: string;
};

export default function MessageButtons({ phone, text }: Props) {
  const number = взятьЦифрыТелефона(phone);
  const message = encodeURIComponent(очиститьТекст(text));

  return (
    <>
      <a href={"https://wa.me/" + number + "?text=" + message} target="_blank" rel="noreferrer" className="button-dark"><WhatsappLogoIcon />Написать в WhatsApp</a>
      <a href={"sms:+" + number + "?&body=" + message} className="button-dark sms-button"><ChatTextIcon />Отправить SMS</a>
    </>
  );
}
