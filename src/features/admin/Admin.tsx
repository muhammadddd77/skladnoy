import { Suspense } from "react";
import { ArrowRightIcon, SignOutIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import type { User } from "../../shared/api/types";
import { getCurrentMonth } from "../../shared/lib/format";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import Hall from "../../shared/ui/Hall";
import { ExitButton } from "../auth";
import { getDashboard } from "../dashboard";

async function Tasks() {
  const { data, error } = await getDashboard(getCurrentMonth());

  if (!data) return <ErrorBox text={error} />;

  return (
    <>
      <Link href="/orders" className="price admin-link">
        <p>Новые заказы</p>
        <b>{data.newOrdersCount}<ArrowRightIcon /></b>
      </Link>
      <Link href="/returns" className="price admin-link">
        <p>Возвраты</p>
        <b>{data.pendingReturnsCount}<ArrowRightIcon /></b>
      </Link>
    </>
  );
}

export default function Admin({ user }: { user: User | null }) {
  return (
    <>
      <Hall photo="low">
        <div className="hall-bottom">
          <div className="admin-name">
            <span className="admin-letter" aria-hidden="true">{user?.name[0].toUpperCase()}</span>
            <div>
              <h1>{user?.name}</h1>
              <p>Владелец склада</p>
            </div>
          </div>
          <ExitButton className="button-dark"><SignOutIcon />Выйти</ExitButton>
        </div>
      </Hall>

      <div className="product-top">
        <section className="panel">
          <div className="panel-top">
            <h2>Мои данные</h2>
          </div>

          <div className="price">
            <p>Имя</p>
            <b>{user?.name}</b>
          </div>
          <div className="price">
            <p>Логин</p>
            <b>{user?.login}</b>
          </div>
          <div className="price">
            <p>Доступ</p>
            <b>Весь склад</b>
          </div>
        </section>

        <section className="panel">
          <div className="panel-top">
            <h2>Ждут моего решения</h2>
          </div>

          <Suspense fallback={<Loading />}><Tasks /></Suspense>
        </section>
      </div>
    </>
  );
}
