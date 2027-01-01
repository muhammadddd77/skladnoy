"use client";

import { useState } from "react";
import { MagnifyingGlassIcon, UserIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { отправить } from "../../shared/api/send";
import type { OrderLink, Product, Wholesaler } from "../../shared/api/types";
import { взятьЧисло, написатьЦену } from "../../shared/lib/numbers";
import Button from "../../shared/ui/Button";
import Select from "../../shared/ui/Select";
import { создатьСсылку } from "./actions";
import LinkItems from "./LinkItems";
import LinkReady from "./LinkReady";
import LinkTerms from "./LinkTerms";
import PriceSheet from "./PriceSheet";
import { linkSchema } from "./schema";
import type { LinkData } from "./schema";

type Props = {
  products: Product[];
  wholesalers: Wholesaler[];
  forWhom: string;
  site: string;
};

function взятьЗаписи(products: Product[]) {
  return products.map((product) => ({ productId: product.id, name: product.name, isChosen: false, price: написатьЦену(product.wholesalePrice) }));
}

function взятьКонецСрока(days: string) {
  if (!days) return undefined;

  const date = new Date();
  date.setDate(date.getDate() + Number(days));
  return date.toISOString();
}

export default function LinkForm({ products, wholesalers, forWhom, site }: Props) {
  const [search, setSearch] = useState("");
  const [link, setLink] = useState<OrderLink | null>(null);

  const { register, handleSubmit, control, setValue, setError, clearErrors, formState: { errors, isSubmitting } } = useForm<LinkData>({
    resolver: zodResolver(linkSchema),
    defaultValues: {
      wholesalerId: forWhom,
      days: "7",
      items: взятьЗаписи(products),
    },
  });

  const wholesalerId = useWatch({ control, name: "wholesalerId" });
  const days = useWatch({ control, name: "days" });
  const items = useWatch({ control, name: "items" });

  const wholesaler = wholesalers.find((item) => item.id === wholesalerId);
  const chosen = items.filter((item) => item.isChosen);
  const isAll = chosen.length === products.length;

  function выбратьВсе() {
    const newItems = items.map((item) => ({ ...item, isChosen: !isAll }));

    setValue("items", newItems);
    clearErrors();
  }

  async function сохранитьСсылку(form: LinkData) {
    const goods = form.items.filter((item) => item.isChosen);

    const { data, error } = await отправить(создатьСсылку({
      wholesalerId: form.wholesalerId || undefined,
      expiresAt: взятьКонецСрока(form.days),
      items: goods.map((item) => ({ productId: item.productId, price: взятьЧисло(item.price) })),
    }));

    if (!data) return setError("root", { message: error });

    setLink(data);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (link) {
    return (
      <div className="link-columns">
        <LinkReady link={link} site={site} />
        <PriceSheet name={wholesaler?.name} end={взятьКонецСрока(days)} items={chosen} />
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(сохранитьСсылку, () => setSearch(""))} noValidate autoComplete="off" className="link-columns">
      <section className="panel">
        <div className="grid gap-x-5 md:grid-cols-2">
          <Select label="Для кого" icon={<UserIcon />} defaultValue={forWhom} {...register("wholesalerId")}>
            <option value="">Новый оптовик, без имени</option>
            {wholesalers.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
          </Select>

          <LinkTerms days={days} register={register} />
        </div>

        <div className="mb-4 flex gap-2">
          <label className="field flex-1">
            <MagnifyingGlassIcon />
            <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Найти товар" aria-label="Найти товар" />
          </label>
          <button type="button" onClick={выбратьВсе} className="button-dark tall">{isAll ? "Снять все" : "Отметить все"}</button>
        </div>

        <LinkItems products={products} items={items} search={search.trim()} register={register} errors={errors} />
      </section>

      <aside>
        <PriceSheet name={wholesaler?.name} end={взятьКонецСрока(days)} items={chosen}>
          <p role="alert" className="paper-error">{errors.items?.root?.message || errors.items?.message || errors.root?.message}</p>
          <Button disabled={isSubmitting} className="tall w-full">{isSubmitting ? "Создаём..." : "Создать ссылку"}</Button>
          <Link href="/links" className="link-close">Закрыть</Link>
        </PriceSheet>
      </aside>
    </form>
  );
}
