"use client";

import { useState } from "react";
import { QrCodeIcon } from "@phosphor-icons/react";
import { send } from "../../shared/api/send";
import type { Sale } from "../../shared/api/types";
import { showQty } from "../../shared/lib/format";
import Button from "../../shared/ui/Button";
import { postSale } from "./actions";
import Cart from "./Cart";
import { useCartStore } from "./cartStore";
import { getLines } from "./getLines";
import type { ShopProduct } from "./getLines";
import { getSaleError } from "./getSaleError";
import GoodsList from "./GoodsList";
import GoodsSearch from "./GoodsSearch";
import Scanner from "./Scanner";
import SellBar from "./SellBar";

export default function SaleScreen({ products }: { products: ShopProduct[] }) {
  const { items, setCount, clearCart } = useCartStore();
  const [search, setSearch] = useState("");
  const [sale, setSale] = useState<Sale | null>(null);
  const [error, setError] = useState("");
  const [isSelling, setIsSelling] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const lines = getLines(items, products);
  const quantity = lines.reduce((sum, line) => sum + line.count, 0);
  const total = lines.reduce((sum, line) => sum + line.count * line.price, 0);
  const isShort = lines.some((line) => line.count > line.quantity);
  const canSell = lines.length > 0 && !isShort && !isSelling;

  const text = search.trim().toLowerCase();
  const found = products.filter((product) => (product.name + " " + product.code + " " + product.color).toLowerCase().includes(text));

  function getCount(id: string) {
    return items.find((item) => item.id === id)?.count || 0;
  }

  function changeCount(id: string, count: number) {
    setCount(id, count);
    setSale(null);
    setError("");
  }

  function addProduct(product: ShopProduct) {
    changeCount(product.id, getCount(product.id) + 1);
  }

  function addFirst() {
    const product = found.find((item) => getCount(item.id) < item.quantity);

    if (!text || !product || isSelling) return;
    addProduct(product);
    setSearch("");
  }

  function scanCode(code: string) {
    const product = products.find((item) => item.code === code);

    if (!product) return { isAdded: false, text: "Этого товара нет в вашем магазине" };
    if (product.quantity === 0) return { isAdded: false, text: product.name + ": в магазине 0 шт" };
    if (getCount(product.id) >= product.quantity) return { isAdded: false, text: product.name + ": больше нет, в магазине " + showQty(product.quantity) };

    addProduct(product);
    return { isAdded: true, text: product.name + ": в чеке " + showQty(getCount(product.id) + 1) };
  }

  async function sell() {
    setIsSelling(true);
    setError("");

    const list = lines.map((line) => ({ productId: line.id, quantity: line.count }));
    const answer = await send(postSale(list));

    setIsSelling(false);

    if (!answer.data) {
      setError(getSaleError(answer.error, answer.code));
      setIsCartOpen(true);
      return;
    }

    clearCart();
    setSale(answer.data);
    setIsCartOpen(false);
  }

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
      <section className="panel max-md:!p-3">
        <div className="mb-3 flex gap-2">
          <GoodsSearch search={search} onSearch={setSearch} onEnter={addFirst} />
          <Button onClick={() => setIsScanning(true)} className="!h-11"><QrCodeIcon /><span className="max-md:hidden">Сканировать</span>QR</Button>
        </div>
        <GoodsList products={found} isSelling={isSelling} getCount={getCount} onAdd={addProduct} />
      </section>

      {isCartOpen && <button onClick={() => setIsCartOpen(false)} aria-label="Закрыть чек" className="fixed inset-0 z-9 bg-[#05080ba6] lg:hidden" />}

      <aside className={"lg:sticky lg:top-6 " + (isCartOpen ? "max-lg:fixed max-lg:inset-x-0 max-lg:bottom-0 max-lg:z-10 max-lg:max-h-[90svh] max-lg:overflow-y-auto" : "max-lg:hidden")}>
        <Cart lines={lines} quantity={quantity} total={total} sale={sale} error={error} isSelling={isSelling} canSell={canSell} onChange={changeCount} onClear={clearCart} onClose={() => setIsCartOpen(false)} onSell={sell} />
      </aside>

      <SellBar quantity={quantity} total={total} sale={sale} isSelling={isSelling} canSell={canSell} onOpen={() => setIsCartOpen(true)} onSell={sell} />

      {isScanning && <Scanner onScan={scanCode} onClose={() => setIsScanning(false)} />}
    </div>
  );
}
