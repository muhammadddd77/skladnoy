import type { Metadata } from "next";
import { PublicOrder } from "../../../features/public-order";
import { взятьТему } from "../../../features/theme/getTheme";

export const metadata: Metadata = {
  title: "Ваш прайс",
  description: "Выберите товары и отправьте заказ. Пароль не нужен.",
  openGraph: { title: "Ваш прайс", description: "Выберите товары и отправьте заказ. Пароль не нужен." },
  robots: { index: false },
};

export default async function Page({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  return <PublicOrder token={token} theme={await взятьТему()} />;
}
