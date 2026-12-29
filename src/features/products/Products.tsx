"use client";

import { useState } from "react";
import { PackageIcon, PlusIcon } from "@phosphor-icons/react";
import { keepPreviousData, useInfiniteQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { getData } from "../../shared/api/getData";
import { queryKeys } from "../../shared/api/queryKeys";
import type { Product } from "../../shared/api/types";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import Search from "../../shared/ui/Search";
import { getProducts } from "./actions";
import ProductForm from "./ProductForm";
import ProductTable from "./ProductTable";

export default function Products() {
  const router = useRouter();
  const params = useSearchParams();
  const [open, setOpen] = useState(false);
  const [newId, setNewId] = useState("");
  const search = params.get("search") || "";

  const { data, error, isPending, refetch, hasNextPage, fetchNextPage, isFetchingNextPage } = useInfiniteQuery({
    queryKey: [queryKeys.products, "list", search],
    queryFn: ({ pageParam }) => getData(getProducts(search, pageParam)),
    initialPageParam: null as string | null,
    getNextPageParam: (page) => page.nextCursor,
    placeholderData: keepPreviousData,
  });

  const products = data?.pages.flatMap((page) => page.items) || [];
  const isEmpty = data && products.length === 0;

  function showNew(product: Product) {
    setOpen(false);
    setNewId(product.id);
    router.push("/products");
  }

  return (
    <>
      <div className="page-top">
        <h1 className="title">Товары</h1>
        <div className="page-buttons">
          <button onClick={() => setOpen(true)} className="button-dark"><PackageIcon />Новый товар</button>
          <Link href="/receipts/new" className="button"><PlusIcon />Приход</Link>
        </div>
      </div>

      <section className="panel">
        <Search label="Название или код товара" />

        {isPending && <Loading />}
        {error && <ErrorBox error={error} onRetry={refetch} />}
        {products.length > 0 && <ProductTable products={products} newId={newId} />}
        {isEmpty && search && <p className="text-gray">Ничего не нашли. Проверьте название или код.</p>}

        {isEmpty && !search && (
          <>
            <p className="mb-4 text-gray">Товаров пока нет. Добавьте первый, и он появится здесь.</p>
            <button onClick={() => setOpen(true)} className="button-dark">Новый товар</button>
          </>
        )}

        {hasNextPage && <button onClick={() => fetchNextPage()} disabled={isFetchingNextPage} className="button-dark mx-auto mt-5">{isFetchingNextPage ? "Загружаем..." : "Загрузить ещё"}</button>}
      </section>

      {open && <ProductForm onClose={() => setOpen(false)} onSave={showNew} />}
    </>
  );
}
