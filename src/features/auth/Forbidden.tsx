import Link from "next/link";
import type { User } from "../../shared/api/types";

export default function Forbidden({ user }: { user: User | null }) {
  let text = "Касса открыта только кассиру";
  let button = "На главную";
  let path = "/";

  if (user?.role === "CASHIER") {
    text = "Закупочные цены, оптовики и остатки склада открыты только владельцу";
    button = "Вернуться к продаже";
    path = "/pos";
  }

  return (
    <div className="auth-form">
      <h1 className="title mb-6">Нет доступа</h1>
      <p>{text}</p>
      <Link href={path} className="button mt-8">{button}</Link>
    </div>
  );
}
