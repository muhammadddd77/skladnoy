"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { ArrowUUpLeftIcon, ClipboardTextIcon, FileTextIcon, HouseIcon, LinkIcon, ListIcon, PackageIcon, PlusIcon, ReceiptIcon, SignOutIcon, StackIcon, StorefrontIcon, TruckIcon, UsersIcon, WarehouseIcon, XIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { ExitButton } from "../../features/auth";
import { ThemeButton } from "../../features/theme";
import type { Theme } from "../../features/theme";
import type { User } from "../api/types";
import MenuLink from "./MenuLink";
import Refresh from "./Refresh";

type Props = {
  user: User | null;
  theme: Theme;
  newOrders: number;
  newReturns: number;
  children: ReactNode;
};

export default function AdminLayout({ user, theme, newOrders, newReturns, children }: Props) {
  const [open, setOpen] = useState(false);

  function закрытьМеню() {
    setOpen(false);
  }

  return (
    <div className="page admin">
      <Refresh />
      <button onClick={() => setOpen(true)} aria-label="Открыть меню" className="menu-button"><ListIcon /></button>

      <aside className={open ? "menu open" : "menu"}>
        <div className="menu-logo">
          <WarehouseIcon />
          Склад и продажи
          <button onClick={закрытьМеню} aria-label="Закрыть меню" className="menu-close"><XIcon /></button>
        </div>

        <nav onClick={закрытьМеню}>
          <MenuLink href="/"><HouseIcon />Главная</MenuLink>

          <p>Склад</p>
          <MenuLink href="/products"><PackageIcon />Товары</MenuLink>
          <MenuLink href="/receipts"><ReceiptIcon />Приходы</MenuLink>
          <MenuLink href="/batches"><StackIcon />Партии и движения</MenuLink>
          <MenuLink href="/transfer"><TruckIcon />Выход со склада</MenuLink>

          <p>Оптовики</p>
          <MenuLink href="/orders"><ClipboardTextIcon />Заказы{newOrders > 0 && <b>{newOrders}</b>}</MenuLink>
          <MenuLink href="/wholesalers"><UsersIcon />Оптовики и долги</MenuLink>
          <MenuLink href="/links"><LinkIcon />Ссылки на заказ</MenuLink>
          <MenuLink href="/shipments"><FileTextIcon />Накладные</MenuLink>

          <p>Магазины</p>
          <MenuLink href="/shops"><StorefrontIcon />Магазины и кассиры</MenuLink>
          <MenuLink href="/returns"><ArrowUUpLeftIcon />Возвраты{newReturns > 0 && <b>{newReturns}</b>}</MenuLink>

          <Link href="/receipts/new" className="menu-receipt"><PlusIcon />Приход</Link>
        </nav>

        <div className="menu-theme">Тема<ThemeButton theme={theme} /></div>
        <div onClick={закрытьМеню} className="menu-user">
          <MenuLink href="/admin"><i aria-hidden="true">{user?.name[0].toUpperCase()}</i>{user?.name}</MenuLink>
          <ExitButton><SignOutIcon />Выйти</ExitButton>
        </div>
      </aside>

      <main className="content">
        {children}
      </main>
    </div>
  );
}
