import { Suspense } from "react";
import { ArrowLeftIcon, PlusIcon } from "@phosphor-icons/react/ssr";
import { headers } from "next/headers";
import Link from "next/link";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import { getWholesalers } from "../wholesalers";
import { getLinkProducts, getLinks } from "./actions";
import LinkForm from "./LinkForm";
import LinkTable from "./LinkTable";

type Props = {
  isNew: boolean;
  forWhom: string;
};

async function NewLink({ forWhom }: { forWhom: string }) {
  const { data: products, error } = await getLinkProducts();
  const { data: wholesalers, error: wholesalersError } = await getWholesalers();

  if (!products || !wholesalers) return <div className="panel mb-5"><ErrorBox text={error || wholesalersError} /></div>;
  if (products.length === 0) return <p className="panel mb-5 text-gray">Сначала добавьте товар, потом соберите из него прайс.</p>;

  return <LinkForm products={products} wholesalers={wholesalers} forWhom={forWhom} />;
}

async function LinkList() {
  const { data, error } = await getLinks();
  const host = (await headers()).get("host");

  if (!data) return <ErrorBox text={error} />;
  if (data.length === 0) return <p className="text-gray">Ссылок пока нет. Создайте первую и отправьте оптовику.</p>;

  return <LinkTable links={data} site={"http://" + host} />;
}

async function LinkFacts() {
  const { data } = await getLinks();

  if (!data) return;

  return (
    <dl className="hall-facts">
      <div><dt>Работают</dt><dd>{data.filter((link) => link.status === "ACTIVE").length}</dd></div>
      <div><dt>Всего</dt><dd>{data.length}</dd></div>
    </dl>
  );
}

export default function Links({ isNew, forWhom }: Props) {
  return (
    <>
      <section className="hall">
        <div className="hall-photo" aria-hidden="true"><div className="hall-stage bg-[url(../3d/link.webp)]" /></div>
        {isNew && <Link href="/links" className="link back"><ArrowLeftIcon />Ссылки на заказ</Link>}
        <div className="hall-bottom">
          <div>
            <h1>{isNew ? "Новая ссылка" : "Ссылки на заказ"}</h1>
            {isNew && <p>Отметьте товары и поставьте цены, оптовик закажет сам.</p>}
            {!isNew && <Suspense><LinkFacts /></Suspense>}
          </div>
          {!isNew && <Link href="/links?new=1" className="button"><PlusIcon />Новая ссылка</Link>}
        </div>
      </section>

      {isNew && <Suspense fallback={<div className="panel"><Loading /></div>}><NewLink forWhom={forWhom} /></Suspense>}
      {!isNew && <section className="panel"><Suspense fallback={<Loading />}><LinkList /></Suspense></section>}
    </>
  );
}
