import { Suspense } from "react";
import { PackageIcon, PlusIcon, QrCodeIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import MoreButton from "../../shared/ui/MoreButton";
import Search from "../../shared/ui/Search";
import { взятьТовары } from "./actions";
import ProductButton from "./ProductButton";
import ProductRack from "./ProductRack";
import ProductTable from "./ProductTable";

type Props = {
  search: string;
  pages: number;
  newId: string;
};

async function ProductList({ search, pages, newId }: Props) {
  const { data, error } = await взятьТовары(search, pages);

  if (!data) return <div className="panel"><ErrorBox text={error} /></div>;
  if (data.items.length === 0 && search) return <p className="panel text-gray">Ничего не нашли. Проверьте название или код.</p>;
  if (data.items.length === 0) return <p className="panel text-gray">Товаров пока нет. Нажмите «Новый товар», и первый появится здесь.</p>;

  return (
    <>
      <ProductRack products={data.items} />
      <section className="panel">
        <ProductTable products={data.items} newId={newId} />
        {data.nextCursor && <MoreButton pages={pages} />}
      </section>
    </>
  );
}

export default function Products({ search, pages, newId }: Props) {
  return (
    <>
      <div className="page-top product-search">
        <h1 className="title">Товары</h1>
        <Search label="Название или код товара" />
        <div className="page-buttons">
          <a href="/products/labels" className="button-dark"><QrCodeIcon />Наклейки с QR</a>
          <ProductButton><PackageIcon />Новый товар</ProductButton>
          <Link href="/receipts/new" className="button"><PlusIcon />Приход</Link>
        </div>
      </div>

      <Suspense fallback={<div className="rack"><Loading /></div>}><ProductList search={search} pages={pages} newId={newId} /></Suspense>
    </>
  );
}
