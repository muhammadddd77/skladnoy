"use client";

import { useState } from "react";
import { ArrowLeftIcon, PencilSimpleIcon } from "@phosphor-icons/react";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { getData } from "../../shared/api/getData";
import { queryKeys } from "../../shared/api/queryKeys";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import { getProduct } from "./actions";
import ProductBatches from "./ProductBatches";
import ProductForm from "./ProductForm";
import ProductMovements from "./ProductMovements";
import ProductName from "./ProductName";
import ProductPlaces from "./ProductPlaces";
import ProductPrices from "./ProductPrices";

export default function ProductPage({ id }: { id: string }) {
  const [open, setOpen] = useState(false);
  const { data, error, isPending, refetch } = useQuery({ queryKey: [queryKeys.products, id], queryFn: () => getData(getProduct(id)) });

  return (
    <>
      <Link href="/products" className="link back"><ArrowLeftIcon />Товары</Link>

      {isPending && <div className="panel"><Loading /></div>}
      {error && <div className="panel"><ErrorBox error={error} onRetry={refetch} /></div>}

      {data && (
        <div className="flex flex-col gap-5">
          <div className="product-title">
            <ProductName product={data}><h1 className="title">{data.name}</h1></ProductName>
            <button onClick={() => setOpen(true)} className="button-dark"><PencilSimpleIcon />Изменить</button>
          </div>

          <div className="product-top">
            <ProductPlaces product={data} />
            <ProductPrices product={data} />
          </div>
          <ProductBatches batches={data.batches} />
          <ProductMovements id={id} />
        </div>
      )}

      {data && open && <ProductForm product={data} onClose={() => setOpen(false)} onSave={() => setOpen(false)} />}
    </>
  );
}
