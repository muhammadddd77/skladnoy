import { Suspense } from "react";
import Hall from "../../shared/ui/Hall";
import Loading from "../../shared/ui/Loading";
import Paper from "../../shared/ui/Paper";
import { взятьФото } from "../products";
import { ThemeButton } from "../theme";
import type { Theme } from "../theme";
import { взятьПрайс } from "./actions";
import { взятьОшибкуСсылки } from "./getLinkError";
import Opening from "./Opening";
import OrderForm from "./OrderForm";
import type { OrderItem } from "./schema";

type Props = {
  token: string;
  theme: Theme;
};

async function PriceList({ token }: { token: string }) {
  const { data, error, code } = await взятьПрайс(token);

  if (!data) {
    return (
      <Paper className="order-error">
        <h1>Прайс не открылся</h1>
        <p role="alert">{взятьОшибкуСсылки(error, code)}</p>
      </Paper>
    );
  }

  const withPhoto: OrderItem[] = [];
  const withoutPhoto: OrderItem[] = [];

  for (const item of data.items) {
    const photo = await взятьФото(item.productId);
    const good = { ...item, photo, quantity: "" };

    if (photo) withPhoto.push(good);
    else withoutPhoto.push(good);
  }

  return (
    <>
      <Opening />
      <OrderForm token={token} expiresAt={data.expiresAt} goods={[...withPhoto, ...withoutPhoto]} />
    </>
  );
}

export default function PublicOrder({ token, theme }: Props) {
  return (
    <main className="order-page">
      <div className="order-theme"><ThemeButton theme={theme} /></div>
      <Hall photo="pallet" quantity={256}>
        <Suspense fallback={<Loading />}><PriceList token={token} /></Suspense>
      </Hall>
    </main>
  );
}
