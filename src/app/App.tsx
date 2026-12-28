import { Route, Routes } from "react-router";
import { AuthLayout, Forbidden, Login, Register } from "../features/auth";
import { Dashboard } from "../features/dashboard";
import { Pos } from "../features/pos";
import AdminLayout from "../shared/layout/AdminLayout";
import Soon from "../shared/ui/Soon";
import CheckRole from "./CheckRole";

export default function App() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forbidden" element={<Forbidden />} />
      </Route>

      <Route element={<CheckRole role="ADMIN" />}>
        <Route element={<AdminLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/products" element={<Soon title="Товары" />} />
          <Route path="/products/:id" element={<Soon title="Товар" />} />
          <Route path="/batches" element={<Soon title="Партии и движения" />} />
          <Route path="/transfer" element={<Soon title="Выход со склада" />} />
          <Route path="/receipts/new" element={<Soon title="Приход" />} />
          <Route path="/receipts/:id" element={<Soon title="Приход" />} />
          <Route path="/orders" element={<Soon title="Заказы" />} />
          <Route path="/orders/:id" element={<Soon title="Заказ" />} />
          <Route path="/wholesalers" element={<Soon title="Оптовики и долги" />} />
          <Route path="/wholesalers/:id" element={<Soon title="Оптовик" />} />
          <Route path="/links" element={<Soon title="Ссылки на заказ" />} />
          <Route path="/shipments" element={<Soon title="Накладные" />} />
          <Route path="/shipments/:id" element={<Soon title="Накладная" />} />
          <Route path="/shops" element={<Soon title="Магазины и кассиры" />} />
          <Route path="/returns" element={<Soon title="Возвраты" />} />
        </Route>
      </Route>

      <Route element={<CheckRole role="CASHIER" />}>
        <Route path="/pos" element={<Pos />} />
      </Route>

      <Route path="*" element={<p className="p-6">Страница не найдена</p>} />
    </Routes>
  );
}
