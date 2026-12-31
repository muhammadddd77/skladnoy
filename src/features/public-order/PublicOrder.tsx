import { Suspense } from "react";
import Hall from "../../shared/ui/Hall";
import Loading from "../../shared/ui/Loading";
import Paper from "../../shared/ui/Paper";
import { getPhoto } from "../products";
import { ThemeButton } from "../theme";
import type { Theme } from "../theme";
import { getPublicLink } from "./actions";
import { getLinkError } from "./getLinkError";
import Opening from "./Opening";
import OrderForm from "./OrderForm";

type Props = {
  token: string;
  theme: Theme;
};

async function PriceList({ token }: { token: string }) {
  const { data, error, code } = await getPublicLink(token);

  if (!data) {
    return (
      <Paper className="mx-auto mt-40 max-w-130 px-6 py-8">
        <h1 className="mb-2 !pt-0 !text-2xl !leading-9">Прайс не открылся</h1>
        <p role="alert">{getLinkError(error, code)}</p>
      </Paper>
    );
  }

  const photos = await Promise.all(data.items.map((item) => getPhoto(item.productId)));
  const goods = data.items.map((item, index) => ({ ...item, photo: photos[index], quantity: "" }));
  goods.sort((first, second) => Number(Boolean(second.photo)) - Number(Boolean(first.photo)));

  return (
    <>
      <Opening />
      <OrderForm token={token} expiresAt={data.expiresAt} goods={goods} />
    </>
  );
}

export default function PublicOrder({ token, theme }: Props) {
  return (
    <main className="relative isolate mx-auto min-h-svh max-w-310 px-6 pt-6 pb-28 max-md:px-3 [&_.hall-photo]:!inset-x-[calc(50%-50vw)] [&_.hall]:!block">
      <div className="absolute top-6 right-6 z-5 max-md:right-3"><ThemeButton theme={theme} /></div>
      <Hall photo="pallet" quantity={256}>
        <Suspense fallback={<Loading />}><PriceList token={token} /></Suspense>
      </Hall>
    </main>
  );
}
