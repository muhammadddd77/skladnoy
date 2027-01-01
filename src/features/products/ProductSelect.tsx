"use client";

import { useRef, useState } from "react";
import type { FocusEvent } from "react";
import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import { отправить } from "../../shared/api/send";
import type { Product } from "../../shared/api/types";
import { показатьКоличество } from "../../shared/lib/format";
import { взятьТовары } from "./actions";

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

  async function найтиТовары(search: string) {
    setErrorText("");
    const { data, error } = await отправить(взятьТовары(search, 1));

    setProducts(data?.items || null);
    setErrorText(error || "");
  }

  function поменятьПоиск(search: string) {
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => найтиТовары(search), 300);
  }

  function открытьСписок() {
    setOpen(true);
    найтиТовары(input.current?.value.trim() || "");
  }

  function выбрать(product: Product) {
    if (input.current) input.current.value = "";
    setOpen(false);
    onSelect(product);
  }

  function уйти(event: FocusEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  }

  return (
    <div onBlur={уйти} className="product-select">
      <label className="field">
        <MagnifyingGlassIcon />
        <input ref={input} onChange={(event) => поменятьПоиск(event.target.value.trim())} onFocus={открытьСписок} maxLength={100} autoComplete="off" placeholder="Добавить: название или код" aria-label="Добавить товар" />
      </label>

      {open && (
        <div tabIndex={-1} className="product-options">
          {errorText && <p className="text-error">{errorText}</p>}
          {!list && !errorText && <p className="text-gray">Ищем...</p>}
          {list?.length === 0 && <p className="text-gray">Такого товара нет или он уже добавлен</p>}

          {list?.map((product) => (
            <button key={product.id} type="button" onClick={() => выбрать(product)}>
              <span>{product.name}{product.color && ", " + product.color}</span>
              <span className="text-gray">{показатьКоличество(product.warehouseQty)}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
