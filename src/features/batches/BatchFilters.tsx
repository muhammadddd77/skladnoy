import { PackageIcon } from "@phosphor-icons/react/ssr";
import Form from "next/form";
import Link from "next/link";
import { getToday } from "../../shared/lib/format";
import Button from "../../shared/ui/Button";
import ErrorBox from "../../shared/ui/ErrorBox";
import { getBatchProducts } from "./actions";

type Props = {
  product: string;
  from: string;
  to: string;
};

export default async function BatchFilters({ product, from, to }: Props) {
  const { data, error } = await getBatchProducts();

  if (!data) return <ErrorBox text={error} />;

  return (
    <Form key={product + from + to} action="/batches" scroll={false} className="mb-6 grid grid-cols-2 items-end gap-3 min-[1100px]:grid-cols-[minmax(0,1fr)_170px_170px_auto]">
      <label className="col-span-2 min-[1100px]:col-span-1">
        <span className="block h-6 text-sm text-gray">Товар</span>
        <span className="field">
          <PackageIcon />
          <select name="product" defaultValue={product} className="select">
            <option value="">Все товары</option>
            {data.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select>
        </span>
      </label>

      <label>
        <span className="block h-6 text-sm text-gray">Приход с</span>
        <span className="field"><input type="date" name="from" defaultValue={from} max={getToday()} /></span>
      </label>

      <label>
        <span className="block h-6 text-sm text-gray">Приход по</span>
        <span className="field"><input type="date" name="to" defaultValue={to} max={getToday()} /></span>
      </label>

      <div className="col-span-2 flex gap-2 min-[1100px]:col-span-1">
        <Button className="!h-11 flex-1">Показать</Button>
        {(product || from || to) && <Link href="/batches" scroll={false} className="button-dark !h-11 flex-1 justify-center">Сбросить</Link>}
      </div>
    </Form>
  );
}
