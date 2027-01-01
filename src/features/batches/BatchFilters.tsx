import { PackageIcon } from "@phosphor-icons/react/ssr";
import Form from "next/form";
import Link from "next/link";
import { взятьСегодня } from "../../shared/lib/format";
import Button from "../../shared/ui/Button";
import ErrorBox from "../../shared/ui/ErrorBox";
import { взятьВсеТовары } from "../products";

type Props = {
  product: string;
  from: string;
  to: string;
};

export default async function BatchFilters({ product, from, to }: Props) {
  const { data, error } = await взятьВсеТовары();

  if (!data) return <ErrorBox text={error} />;

  return (
    <Form key={product + from + to} action="/batches" scroll={false} className="batch-filters">
      <label>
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
        <span className="field"><input type="date" name="from" defaultValue={from} max={взятьСегодня()} /></span>
      </label>

      <label>
        <span className="block h-6 text-sm text-gray">Приход по</span>
        <span className="field"><input type="date" name="to" defaultValue={to} max={взятьСегодня()} /></span>
      </label>

      <div>
        <Button className="tall flex-1">Показать</Button>
        {(product || from || to) && <Link href="/batches" scroll={false} className="button-dark tall flex-1 justify-center">Сбросить</Link>}
      </div>
    </Form>
  );
}
