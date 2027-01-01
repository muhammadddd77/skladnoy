"use client";

import { useState } from "react";
import { QrCodeIcon } from "@phosphor-icons/react";
import { отправить } from "../../shared/api/send";
import type { Sale } from "../../shared/api/types";
import { показатьКоличество } from "../../shared/lib/format";
import Button from "../../shared/ui/Button";
import { создатьПродажу } from "./actions";
import Cart from "./Cart";
import { useCartStore } from "./cartStore";
import { посчитатьЧек } from "./countCart";
import type { ShopProduct } from "./countCart";
import GoodsList from "./GoodsList";
import GoodsSearch from "./GoodsSearch";
import Scanner from "./Scanner";
import SellBar from "./SellBar";

function найтиТовары(products: ShopProduct[], search: string) {
  const text = search.trim().toLowerCase();

  return products.filter((product) => {
    const words = product.name + " " + product.code + " " + product.color;
    return words.toLowerCase().includes(text);
  });
}

function взятьОшибкуПродажи(error = "", code = "") {
  if (code === "INSUFFICIENT_STOCK") return "Товара уже меньше. Исправьте количество и продайте ещё раз.";
  if (code) return error;
  return error + ". Продажа могла сохраниться: сначала посмотрите «Мои продажи».";
}

export default function SaleScreen({ products }: { products: ShopProduct[] }) {
  const { items, setCount, clearCart } = useCartStore();
  const [search, setSearch] = useState("");
  const [sale, setSale] = useState<Sale | null>(null);
  const [error, setError] = useState("");
  const [isSelling, setIsSelling] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const { lines, quantity, total, isShort } = посчитатьЧек(items, products);
  const canSell = lines.length > 0 && !isShort && !isSelling;

  const found = найтиТовары(products, search);

  function сколькоВЧеке(id: string) {
    return items.find((item) => item.id === id)?.count || 0;
  }

  function поменятьЧисло(id: string, count: number) {
    setCount(id, count);
    setSale(null);
    setError("");
  }

  function добавитьТовар(product: ShopProduct) {
    поменятьЧисло(product.id, сколькоВЧеке(product.id) + 1);
  }

  function добавитьПервый() {
    const product = found.find((item) => сколькоВЧеке(item.id) < item.quantity);

    if (!search.trim() || !product || isSelling) return;
    добавитьТовар(product);
    setSearch("");
  }

  function сканироватьКод(code: string) {
    const product = products.find((item) => item.code === code);

    if (!product) return { isAdded: false, text: "Этого товара нет в вашем магазине" };

    const count = сколькоВЧеке(product.id);

    if (product.quantity === 0) return { isAdded: false, text: product.name + ": в магазине 0 шт" };
    if (count >= product.quantity) return { isAdded: false, text: product.name + ": больше нет, в магазине " + показатьКоличество(product.quantity) };

    добавитьТовар(product);
    return { isAdded: true, text: product.name + ": в чеке " + показатьКоличество(count + 1) };
  }

  async function продать() {
    setIsSelling(true);
    setError("");

    const list = lines.map((line) => ({ productId: line.id, quantity: line.count }));
    const answer = await отправить(создатьПродажу(list));

    setIsSelling(false);

    if (!answer.data) {
      setError(взятьОшибкуПродажи(answer.error, answer.code));
      setIsCartOpen(true);
      return;
    }

    clearCart();
    setSale(answer.data);
    setIsCartOpen(false);
  }

  return (
    <div className="sale">
      <section className="panel sale-goods">
        <div className="mb-3 flex gap-2">
          <GoodsSearch search={search} onSearch={setSearch} onEnter={добавитьПервый} />
          <Button onClick={() => setIsScanning(true)} className="tall"><QrCodeIcon /><span className="phone-hide">Сканировать</span>QR</Button>
        </div>
        <GoodsList products={found} isSelling={isSelling} getCount={сколькоВЧеке} onAdd={добавитьТовар} />
      </section>

      {isCartOpen && <button onClick={() => setIsCartOpen(false)} aria-label="Закрыть чек" className="sale-shade" />}

      <aside className={isCartOpen ? "sale-cart sale-cart-open" : "sale-cart"}>
        <Cart lines={lines} quantity={quantity} total={total} sale={sale} error={error} isSelling={isSelling} canSell={canSell} onChange={поменятьЧисло} onClear={clearCart} onClose={() => setIsCartOpen(false)} onSell={продать} />
      </aside>

      <SellBar quantity={quantity} total={total} sale={sale} isSelling={isSelling} canSell={canSell} onOpen={() => setIsCartOpen(true)} onSell={продать} />

      {isScanning && <Scanner onScan={сканироватьКод} onClose={() => setIsScanning(false)} />}
    </div>
  );
}
