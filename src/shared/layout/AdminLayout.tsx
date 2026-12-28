import { useState } from "react";
import { ArrowUUpLeftIcon, ClipboardTextIcon, FileTextIcon, HouseIcon, LinkIcon, ListIcon, PackageIcon, PlusIcon, SignOutIcon, StackIcon, StorefrontIcon, TruckIcon, UsersIcon, WarehouseIcon, XIcon } from "@phosphor-icons/react";
import { useQuery } from "@tanstack/react-query";
import { Link, NavLink, Outlet } from "react-router";
import { getDashboard } from "../../features/dashboard";
import { logout } from "../api/client";
import { queryKeys } from "../api/queryKeys";
import { getCurrentMonth } from "../lib/format";
import { useUserStore } from "../lib/userStore";

export default function AdminLayout() {
  const [open, setOpen] = useState(false);
  const user = useUserStore((state) => state.user);
  const month = getCurrentMonth();
  const { data } = useQuery({ queryKey: [queryKeys.dashboard, month], queryFn: () => getDashboard(month) });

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
          <NavLink to="/" end><HouseIcon />Главная</NavLink>

          <p>Склад</p>
          <NavLink to="/products"><PackageIcon />Товары</NavLink>
          <NavLink to="/batches"><StackIcon />Партии и движения</NavLink>
          <NavLink to="/transfer"><TruckIcon />Выход со склада</NavLink>

          <p>Оптовики</p>
          <NavLink to="/orders"><ClipboardTextIcon />Заказы{data && data.newOrdersCount > 0 && <b>{data.newOrdersCount}</b>}</NavLink>
          <NavLink to="/wholesalers"><UsersIcon />Оптовики и долги</NavLink>
          <NavLink to="/links"><LinkIcon />Ссылки на заказ</NavLink>
          <NavLink to="/shipments"><FileTextIcon />Накладные</NavLink>

          <p>Магазины</p>
          <NavLink to="/shops"><StorefrontIcon />Магазины и кассиры</NavLink>
          <NavLink to="/returns"><ArrowUUpLeftIcon />Возвраты{data && data.pendingReturnsCount > 0 && <b>{data.pendingReturnsCount}</b>}</NavLink>

          <Link to="/receipts/new" className="menu-receipt"><PlusIcon />Приход</Link>
        </nav>

        <div className="menu-user">
          {user?.name}
          <button onClick={logout}><SignOutIcon />Выйти</button>
        </div>
      </aside>

      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}
