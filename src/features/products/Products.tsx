import { Suspense } from "react";
import { PackageIcon, PlusIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import MoreButton from "../../shared/ui/MoreButton";
import Search from "../../shared/ui/Search";
import { getProducts } from "./actions";
import ProductButton from "./ProductButton";
import ProductTable from "./ProductTable";

type Props = {
  search: string;
  pages: number;
  newId: string;
};

async function ProductList({ search, pages, newId }: Props) {
  const { data, error } = await getProducts(search, pages);

  if (!data) return <ErrorBox text={error} />;
  if (data.items.length === 0 && search) return <p className="text-gray">Ничего не нашли. Проверьте название или код.</p>;
  if (data.items.length === 0) return <p className="text-gray">Товаров пока нет. Нажмите «Новый товар», и первый появится здесь.</p>;

  return (
    <>
      <ProductTable products={data.items} newId={newId} />
      {data.nextCursor && <MoreButton pages={pages} />}
    </>
  );
}

export default function Products({ search, pages, newId }: Props) {
  return (
    <>
      <div className="page-top">
        <h1 className="title">Товары</h1>
        <div className="page-buttons">
          <ProductButton><PackageIcon />Новый товар</ProductButton>
          <Link href="/receipts/new" className="button"><PlusIcon />Приход</Link>
        </div>
      </div>

      <section className="panel">
        <Search label="Название или код товара" />
        <Suspense fallback={<Loading />}><ProductList search={search} pages={pages} newId={newId} /></Suspense>
      </section>
    </>
  );
}
