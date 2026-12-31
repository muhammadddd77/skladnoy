import Link from "next/link";
import type { OrderLink } from "../../shared/api/types";
import { MailButton } from "../mail";
import CopyButton from "./CopyButton";

type Props = {
  link: OrderLink;
  site: string;
};

export default function LinkReady({ link, site }: Props) {
  const address = site + "/z/" + link.token;
  const hello = link.wholesaler ? "Здравствуйте, " + link.wholesaler.name + "!" : "Здравствуйте!";

  return (
    <section role="status" className="panel">
      <h2 className="font-title text-[26px] leading-9 font-medium">Ссылка готова</h2>
      <p className="mt-1 text-gray">Отправьте адрес оптовику. Он откроет прайс без пароля и закажет сам.</p>
      <p className="my-6 rounded-xl border border-(--line-strong) bg-(--input) px-4 py-3 text-[17px] break-all select-all">{address}</p>

      <div className="page-buttons">
        <CopyButton address={address} className="button" />
        <MailButton subject="Прайс со склада" text={hello + "\n\nВот наш прайс, заказать можно по ссылке:\n" + address} className="button-dark" />
        <Link href="/links" className="button-dark">К списку ссылок</Link>
      </div>
    </section>
  );
}
