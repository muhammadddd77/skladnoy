"use client";

import { useRef, useState } from "react";
import type { FocusEvent } from "react";
import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import { send } from "../../shared/api/send";
import type { Product } from "../../shared/api/types";
import { showQty } from "../../shared/lib/format";
import { getProducts } from "./actions";

type Props = {
  chosen: string[];
  onSelect: (product: Product) => void;
};

export default function ProductSelect({ chosen, onSelect }: Props) {
  const [open, setOpen] = useState(false);
  const [products, setProducts] = useState<Product[] | null>(null);
  const [errorText, setErrorText] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const timer = useRef(0);
  const list = products?.filter((product) => !chosen.includes(product.id));

  async function findProducts(search: string) {
    setErrorText("");
    const { data, error } = await send(getProducts(search, 1));

    setProducts(data?.items || null);
    setErrorText(error || "");
  }

  function changeSearch(search: string) {
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => findProducts(search), 300);
  }

  function openList() {
    setOpen(true);
    findProducts(input.current?.value.trim() || "");
  }

  function choose(product: Product) {
    if (input.current) input.current.value = "";
    setOpen(false);
    onSelect(product);
  }

  function leave(event: FocusEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  }

  return (
    <div onBlur={leave} className="product-select">
      <label className="field">
        <MagnifyingGlassIcon />
        <input ref={input} onChange={(event) => changeSearch(event.target.value.trim())} onFocus={openList} maxLength={100} autoComplete="off" placeholder="Добавить: название или код" aria-label="Добавить товар" />
      </label>

      {open && (
        <div tabIndex={-1} className="product-options">
          {errorText && <p className="text-error">{errorText}</p>}
          {!list && !errorText && <p className="text-gray">Ищем...</p>}
          {list?.length === 0 && <p className="text-gray">Такого товара нет или он уже добавлен</p>}

          {list?.map((product) => (
            <button key={product.id} type="button" onClick={() => choose(product)}>
              <span>{product.name}{product.color && ", " + product.color}</span>
              <span className="text-gray">{showQty(product.warehouseQty)}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
