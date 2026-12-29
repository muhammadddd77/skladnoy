"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { ArrowUUpLeftIcon, ClipboardTextIcon, FileTextIcon, HouseIcon, LinkIcon, ListIcon, PackageIcon, PlusIcon, SignOutIcon, StackIcon, StorefrontIcon, TruckIcon, UsersIcon, WarehouseIcon, XIcon } from "@phosphor-icons/react";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { getDashboard } from "../../features/dashboard";
import { exit } from "../../features/auth";
import { ThemeButton } from "../../features/theme";
import type { Theme } from "../../features/theme";
import { getData } from "../api/getData";
import { queryKeys } from "../api/queryKeys";
import { getCurrentMonth } from "../lib/format";
import { useUserStore } from "../lib/userStore";
import MenuLink from "./MenuLink";

export default function AdminLayout({ theme, children }: { theme: Theme; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const user = useUserStore((state) => state.user);
  const month = getCurrentMonth();
  const { data } = useQuery({ queryKey: [queryKeys.dashboard, month], queryFn: () => getData(getDashboard(month)) });
  const newOrders = data?.newOrdersCount || 0;
  const newReturns = data?.pendingReturnsCount || 0;

  function closeMenu() {
    setOpen(false);
  }

  return (
    <div className="page admin">
      <button onClick={() => setOpen(true)} aria-label="Открыть меню" className="menu-button"><ListIcon /></button>

      <aside className={open ? "menu open" : "menu"}>
        <div className="menu-logo">
          <WarehouseIcon />
          Склад и продажи
          <button onClick={closeMenu} aria-label="Закрыть меню" className="menu-close"><XIcon /></button>
        </div>

        <nav onClick={closeMenu}>
          <MenuLink href="/"><HouseIcon />Главная</MenuLink>

          <p>Склад</p>
          <MenuLink href="/products"><PackageIcon />Товары</MenuLink>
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
        <div className="menu-user">
          {user?.name}
          <button onClick={exit}><SignOutIcon />Выйти</button>
        </div>
      </aside>

      <main className="content">
        {children}
      </main>
    </div>
  );
}
