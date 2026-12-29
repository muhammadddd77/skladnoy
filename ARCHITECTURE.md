# Архитектура «Склад и продажи»

Где лежит каждый файл и зачем он нужен. Что делать и в каком порядке, написано в `TZ.md`, раздел 2.

- **Сейчас:** вход, главная и товары готовы. Файлов со словом «потом» ещё нет, добавим их по шагам из `TZ.md`.
- **Проект на Next.js 16.** До этого был Vite, копия лежит в `Desktop/internet-magazin-vite-kopiya`.
- **Дизайн:** «Ангар», картинка `design/glavnaya.png`. Цвета и шрифт в `TZ.md`, раздел 3.
- **Код:** как в `home-work2-for-react/react2`, просто и без лишнего.
- **Backend не трогаем.** Нет нужного запроса: останавливаемся и говорим об этом.

## 1. Как всё связано

```
Браузер                         Наш сервер Next.js                 Backend
Products.tsx  →  getProducts()  →  actions.ts  →  request.ts   →   GET /products
показывает    ←  отдаёт данные  ←              ←  берёт токен   ←   отвечает
                                                 из cookie
```

Страница не знает адрес сервера и токен. `actions.ts` не знает, как выглядит страница. Поэтому ошибку легко найти: не так выглядит, значит смотрим страницу, не те данные, значит смотрим `actions.ts`.

Своего backend внутри проекта нет. Server Actions только передают запрос в `sklad-backend`.

## 2. Главные папки

```
src/
  proxy.ts       кто вошёл и куда ему можно
  3d/            3D-картинки
  app/           адреса страниц, цвета и шрифт
  shared/        общее: нужно многим страницам
  features/      сам проект: одна тема, одна папка
```

**Куда положить новый файл?**

1. Нужен одной теме: в папку этой темы в `features`.
2. Нужен многим темам: в `shared`.
3. Это 3D-картинка: в `3d`.

Папки `app`, `shared` и `features` требует ТЗ преподавателя.

## 3. Карта всех файлов

### `3d`

| Файл              | Что это                                           |
| ----------------- | ------------------------------------------------- |
| `hangar.webp`     | Фон графика на вкладке «Год»                      |
| `auth-back.webp`  | Вход на ноутбуке: стеллажи сзади                  |
| `auth-front.webp` | Вход на ноутбуке: коробки спереди, фон прозрачный |
| `auth-phone.webp` | Вход на телефоне                                  |
| `cart.webp`       | Тележка с коробками: сообщение, 404 и загрузка    |
| `rolik.mp4`       | Ролик в сообщении: тележка везёт коробки на склад   |
| `rolik.webp`      | Кадр ролика, если в компьютере выключена анимация   |

Сюда же потом лягут остальные 3D-картинки. Только реалистичные, как фото. Требования в `TZ.md`, раздел 3.

### `app`

Одна папка это один адрес. В `page.tsx` только одна строка: какую страницу из `features` показать.

| Файл            | Что делает                                  |
| --------------- | ------------------------------------------- |
| `layout.tsx`    | Шрифты, тема, общий вид для всех            |
| `Providers.tsx` | Подключает TanStack Query                   |
| `cookies.ts`    | Читает из cookies пользователя и тему       |
| `index.css`     | Цвета и классы: `panel`, `title`, `button`  |
| `not-found.css` | Вид страницы 404                            |
| `not-found.tsx` | Страница 404                                |
| `(auth)/`       | `login` и `forbidden`, общий вид со складом |
| `(admin)/`      | Все страницы админа с меню слева            |
| `pos/`          | Страницы кассира                            |
| `z/[token]/`    | Страница оптовика, добавим на шаге 13       |

Папка в скобках `( )` в адрес не попадает: `(admin)/products` это `/products`. Папка `[id]` это любой номер: `/products/15`.

Рядом с `app` лежит `src/proxy.ts`. Он работает до открытия страницы: не вошёл, значит `/login`, чужая роль, значит `/forbidden`.

### `shared`

| Файл                     | Что делает                                                            |
| ------------------------ | --------------------------------------------------------------------- |
| `api/request.ts`         | Запрос в backend: токен из cookie, refresh, ошибки                    |
| `api/getData.ts`         | Для `useQuery`: отдаёт данные или показывает ошибку                   |
| `api/types.ts`           | Все типы данных. Копируем из ТЗ преподавателя, раздел 5               |
| `api/queryKeys.ts`       | Имена данных для `useQuery`, чтобы не ошибиться в слове               |
| `lib/format.ts`          | Деньги `1 006,00 $`, количество `40 шт`, дата `31.10.2026`            |
| `lib/errors.ts`          | Текст ошибки для человека                                             |
| `lib/userStore.ts`       | Кто вошёл (Zustand)                                                   |
| `ui/Button.tsx`          | Кнопка                                                                |
| `ui/Input.tsx`           | Поле с подписью и ошибкой                                             |
| `ui/Modal.tsx`           | Окно поверх страницы                                                  |
| `ui/Search.tsx`          | Поле поиска, хранит текст в адресе страницы                           |
| `ui/Confirm.tsx`         | Потом. Окно с вопросом «Точно отменить заказ?»                               |
| `ui/Badge.tsx`           | Потом. Статус: «Новый», «Отправлен», «Долга нет»                             |
| `ui/Loading.tsx`         | Тележка едет, пока данные грузятся                                    |
| `ui/ErrorBox.tsx`        | Текст ошибки и «Повторить»                                            |
| `ui/Toast.tsx`           | Сообщение после сохранения. Вид в `toast.css`                         |
| `lib/toastStore.ts`      | `showToast(title, text)` показывает сообщение                     |
| `layout/AdminLayout.tsx` | Меню админа слева                                                     |
| `layout/MenuLink.tsx`    | Один пункт меню, сам знает, выбран ли он                              |
| `layout/PosLayout.tsx`   | Потом. Шапка кассира                                                         |

### `features`

В каждой папке есть два одинаковых файла: `actions.ts` (запросы этой темы) и `index.ts` (что можно брать другим папкам). Остальные файлы:

| Папка          | По-русски          | Файлы                                                                                                                                                                                                                                                                                                                                                                             |
| -------------- | ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auth`         | Вход               | `AuthLayout.tsx` общий вид: 3D-склад и стекло, `Login.tsx` вход, `schema.ts` проверка форм, `FlyingLetters.tsx` буквы вылетают из поля, `LoginSuccess.tsx` галочка после входа админа, `Forbidden.tsx` нет доступа                                                                                                                                                                |
| `theme`        | День и ночь        | `ThemeButton.tsx` кнопка, `ThemeIcon.tsx` значок, `theme.ts` запоминает выбор, `theme.css` анимация и цвета светлой темы                                                                                                                                                                                                                                                          |
| `dashboard`    | Главная            | `Dashboard.tsx` страница. Её части: `Hero.tsx` заголовок, месяц и кнопки, `Numbers.tsx` числа и долг, `Money.tsx` сумма поднимается от нуля, `IncomeChart.tsx` график, `DayInfo.tsx` строка о выбранном дне, `Columns.tsx` его вид на 7 дней, 14 дней и год, `Trail.tsx` его вид на месяц, `NewOrders.tsx` новые заказы, `NewReturns.tsx` возвраты, `TopProducts.tsx` топ товаров |
| `products`     | Товары             | `Products.tsx` список, `ProductTable.tsx` таблица, `ProductPage.tsx` один товар и его части: `ProductPlaces.tsx` где лежит, `ProductPrices.tsx` цены, `ProductBatches.tsx` партии, `ProductMovements.tsx` история, `ProductForm.tsx` окно товара, `ProductName.tsx` квадрат с буквой и название, `ProductNow.tsx` остатки и цены в окне «Изменить», `schema.ts` правила формы     |
| `receipts`     | Приход             | Потом. `NewReceipt.tsx` новый приход. Его части: `ReceiptItems.tsx` товары, `ReceiptExpenses.tsx` расходы. `countReceipt.ts` расчёт, `ReceiptPage.tsx` готовый приход                                                                                                                                                                                                                    |
| `transfer`     | Выход со склада    | Потом. `Transfer.tsx` отправить товар в магазин, `TransferItems.tsx` таблица товаров                                                                                                                                                                                                                                                                                                                                          |
| `shipments`    | Накладные          | Потом. `ShipmentPage.tsx` одна накладная, `Shipments.tsx` список (бонус)                                                                                                                                                                                                                                                                                                                 |
| `shops`        | Магазины и кассиры | Потом. `Shops.tsx` страница, `ShopForm.tsx` окно магазина, `Cashiers.tsx` таблица кассиров, `CashierForm.tsx` окно кассира, `schema.ts` правила форм                                                                                                                                                                                                                                                                                                |
| `orders`       | Заказы             | Потом. `Orders.tsx` список, `OrderPage.tsx` один заказ, `OrderBadge.tsx` статус заказа                                                                                                                                                                                                                                                                                                                                   |
| `wholesalers`  | Оптовики и долги   | Потом. `Wholesalers.tsx` список, `WholesalerPage.tsx` один оптовик, `WholesalerForm.tsx` окно оптовика, `PaymentForm.tsx` внести оплату, `schema.ts` правила формы                                                                                                                                                                                                                                                  |
| `links`        | Ссылки на заказ    | Потом. `Links.tsx` список, `LinkForm.tsx` новая ссылка, `CopyLink.tsx` адрес и кнопка «Скопировать»                                                                                                                                                                                                                                                                                                                                   |
| `pos`          | Касса              | `Pos.tsx` продажа, `Cart.tsx` чек, `cartStore.ts` что лежит в чеке (Zustand), `MySales.tsx` мои продажи                                                                                                                                                                                                                                                                           |
| `public-order` | Страница оптовика  | Потом. `PublicOrder.tsx` заказ по ссылке, `OrderSent.tsx` заказ отправлен                                                                                                                                                                                                                                                                                                                |
| `returns`      | Возвраты (бонус)   | Потом. `Returns.tsx` решение админа, `PosReturns.tsx` запрос кассира                                                                                                                                                                                                                                                                                                                     |
| `batches`      | Партии (бонус)     | Потом. `Batches.tsx` список партий                                                                                                                                                                                                                                                                                                                                                       |

**Одно правило:** из чужой папки `features` берём только через её `index.ts`. Это требует ТЗ преподавателя.

```ts
// Правильно
import { postReceipt } from "../receipts";
// Неправильно
import { postReceipt } from "../receipts/actions";
```

## 4. Адреса страниц

| Адрес              | Кто     | Файл в `src/features/`           |
| ------------------ | ------- | -------------------------------- |
| `/login`           | все     | `auth/Login.tsx`                 |
| `/forbidden`       | все     | `auth/Forbidden.tsx`             |
| `/`                | админ   | `dashboard/Dashboard.tsx`        |
| `/products`        | админ   | `products/Products.tsx`          |
| `/products/:id`    | админ   | `products/ProductPage.tsx`       |
| `/receipts/new`    | админ   | `receipts/NewReceipt.tsx`        |
| `/receipts/:id`    | админ   | `receipts/ReceiptPage.tsx`       |
| `/transfer`        | админ   | `transfer/Transfer.tsx`          |
| `/shipments/:id`   | админ   | `shipments/ShipmentPage.tsx`     |
| `/shops`           | админ   | `shops/Shops.tsx`                |
| `/orders`          | админ   | `orders/Orders.tsx`              |
| `/orders/:id`      | админ   | `orders/OrderPage.tsx`           |
| `/wholesalers`     | админ   | `wholesalers/Wholesalers.tsx`    |
| `/wholesalers/:id` | админ   | `wholesalers/WholesalerPage.tsx` |
| `/links`           | админ   | `links/Links.tsx`                |
| `/pos`             | кассир  | `pos/Pos.tsx`                    |
| `/pos/sales`       | кассир  | `pos/MySales.tsx`                |
| `/z/:token`        | оптовик | `public-order/PublicOrder.tsx`   |
| `/shipments`       | админ   | `shipments/Shipments.tsx`, бонус |
| `/batches`         | админ   | `batches/Batches.tsx`, бонус     |
| `/returns`         | админ   | `returns/Returns.tsx`, бонус     |
| `/pos/returns`     | кассир  | `returns/PosReturns.tsx`, бонус  |

У `/login` и `/forbidden` общий вид, поэтому они лежат в одной группе `app/(auth)`.

## 5. Какой запрос в каком файле

Здесь все запросы из ТЗ преподавателя. Название функции пишем такое же.

| Файл                      | Функция                   | Запрос                                    |
| ------------------------- | ------------------------- | ----------------------------------------- |
| `shared/api/request.ts`   | `refreshTokens`           | `POST /auth/refresh`                      |
| `auth/actions.ts`         | `logout`                  | `POST /auth/logout`                       |
| `auth/actions.ts`         | `login`                   | `POST /auth/login`                        |
| `dashboard/actions.ts`    | `getDashboard`, `getYear` | `GET /reports/dashboard`, для года 12 раз |
| `products/actions.ts`     | `getProducts`             | `GET /products`                           |
| `products/actions.ts`     | `getProduct`              | `GET /products/:id`                       |
| `products/actions.ts`     | `getMovements`            | `GET /products/:id/movements`             |
| `products/actions.ts`     | `postProduct`             | `POST /products`                          |
| `products/actions.ts`     | `patchProduct`            | `PATCH /products/:id`                     |
| `receipts/actions.ts`     | `getReceipt`              | `GET /receipts/:id`                       |
| `receipts/actions.ts`     | `postReceipt`             | `POST /receipts`                          |
| `transfer/actions.ts`     | `postTransfer`            | `POST /shipments/transfer`                |
| `shipments/actions.ts`    | `getShipment`             | `GET /shipments/:id`                      |
| `shops/actions.ts`        | `getShops`                | `GET /shops`                              |
| `shops/actions.ts`        | `postShop`                | `POST /shops`                             |
| `shops/actions.ts`        | `patchShop`               | `PATCH /shops/:id`                        |
| `shops/actions.ts`        | `getCashiers`             | `GET /cashiers`                           |
| `shops/actions.ts`        | `postCashier`             | `POST /cashiers`                          |
| `shops/actions.ts`        | `patchCashier`            | `PATCH /cashiers/:id`                     |
| `orders/actions.ts`       | `getOrders`               | `GET /orders`                             |
| `orders/actions.ts`       | `getOrder`                | `GET /orders/:id`                         |
| `orders/actions.ts`       | `shipOrder`               | `POST /orders/:id/ship`                   |
| `orders/actions.ts`       | `completeOrder`           | `POST /orders/:id/complete`               |
| `orders/actions.ts`       | `cancelOrder`             | `POST /orders/:id/cancel`                 |
| `wholesalers/actions.ts`  | `getWholesalers`          | `GET /wholesalers`                        |
| `wholesalers/actions.ts`  | `getWholesaler`           | `GET /wholesalers/:id`                    |
| `wholesalers/actions.ts`  | `getWholesalerShipments`  | `GET /wholesalers/:id/shipments`          |
| `wholesalers/actions.ts`  | `getPayments`             | `GET /wholesalers/:id/payments`           |
| `wholesalers/actions.ts`  | `postWholesaler`          | `POST /wholesalers`                       |
| `wholesalers/actions.ts`  | `patchWholesaler`         | `PATCH /wholesalers/:id`                  |
| `wholesalers/actions.ts`  | `postPayment`             | `POST /wholesalers/:id/payments`          |
| `links/actions.ts`        | `getLinks`                | `GET /order-links`                        |
| `links/actions.ts`        | `postLink`                | `POST /order-links`                       |
| `links/actions.ts`        | `patchLink`               | `PATCH /order-links/:id`                  |
| `pos/actions.ts`          | `getPosProducts`          | `GET /pos/products`                       |
| `pos/actions.ts`          | `getSales`                | `GET /pos/sales`                          |
| `pos/actions.ts`          | `postSale`                | `POST /pos/sales`                         |
| `public-order/actions.ts` | `getPublicLink`           | `GET /public/order-links/:token`          |
| `public-order/actions.ts` | `postPublicOrder`         | `POST /public/order-links/:token/orders`  |
| `shipments/actions.ts`    | `getShipments`, бонус     | `GET /shipments`                          |
| `batches/actions.ts`      | `getBatches`, бонус       | `GET /batches`                            |
| `returns/actions.ts`      | `getReturns`, бонус       | `GET /returns`                            |
| `returns/actions.ts`      | `approveReturn`, бонус    | `POST /returns/:id/approve`               |
| `returns/actions.ts`      | `rejectReturn`, бонус     | `POST /returns/:id/reject`                |
| `returns/actions.ts`      | `getPosReturns`, бонус    | `GET /pos/returns`                        |
| `returns/actions.ts`      | `postPosReturn`, бонус    | `POST /pos/returns`                       |

`GET /auth/me` зовём только перед выходом: если токен устарел, он обновится, и сервер точно забудет вход. `GET /receipts` не вызываем, экрана со списком приходов в ТЗ нет.

**Длинные списки.** Сервер отдаёт их частями: `{ items, nextCursor }`.

- Товары: `useInfiniteQuery` и кнопка «Загрузить ещё», почти как `InfiniteTodos.tsx` в домашке.
- Остальные списки: функция `getAll(url)` из `request.ts` загружает все части сразу.

## 6. Как пишем код

Пример на товарах. Остальные темы пишем так же.

**Запросы, `actions.ts`.** Первая строка `"use server"`: эти функции работают на нашем сервере, а не в браузере.

```ts
"use server";

import { request } from "../../shared/api/request";
import type { List, Product, ProductInput } from "../../shared/api/types";

export async function getProducts(search: string, cursor: string | null) {
  return request<List<Product>>("get", "/products", { search, cursor });
}

export async function postProduct(product: ProductInput) {
  return request<Product>("post", "/products", product);
}
```

`request` отдаёт `{ status, data, error }`. Получилось: есть `data`. Не получилось: есть `error` с текстом.

**Адрес, `app/(admin)/products/page.tsx`.**

```tsx
import { Products } from "../../../features/products";

export default function Page() {
  return <Products />;
}
```

**Страница, `Products.tsx`.** `useQuery` прямо в компоненте. `"use client"` пишем там, где есть кнопки, поля и `useState`:

```tsx
"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRouter, useSearchParams } from "next/navigation";
import { getData } from "../../shared/api/getData";
import { queryKeys } from "../../shared/api/queryKeys";
import { getProducts } from "./actions";
import ProductForm from "./ProductForm";

export default function Products() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const params = useSearchParams();
  const search = params.get("search") || "";

  const { data, isError } = useQuery({
    queryKey: [queryKeys.products, search],
    queryFn: () => getData(getProducts(search, null)),
  });
  const products = data?.items;

  return (
    <div>
      <input
        value={search}
        onChange={(e) => router.replace("?search=" + encodeURIComponent(e.target.value))}
        aria-label="Поиск"
      />
      <button onClick={() => setOpen(true)}>Новый товар</button>

      {isError && <p>Нет связи с сервером</p>}
      {!products && !isError && <p>Загрузка...</p>}
      {products?.length === 0 && <p>Товаров пока нет</p>}
      {products?.map((product) => (
        <p key={product.id}>{product.name}</p>
      ))}

      {open && <ProductForm onClose={() => setOpen(false)} />}
    </div>
  );
}
```

**Форма, `ProductForm.tsx`.** React Hook Form и Zod в одном файле, как в `form-react-hook-form`:

```tsx
"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getData } from "../../shared/api/getData";
import { queryKeys } from "../../shared/api/queryKeys";
import { postProduct } from "./actions";

const productSchema = z.object({
  name: z.string().trim().min(1, "Введите название"),
  wholesalePrice: z.number("Введите цену").positive("Цена больше нуля"),
  retailPrice: z.number("Введите цену").positive("Цена больше нуля"),
});

type ProductData = z.infer<typeof productSchema>;

export default function ProductForm({ onClose }: { onClose: () => void }) {
  const queryClient = useQueryClient();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProductData>({
    resolver: zodResolver(productSchema),
  });

  const mutation = useMutation({
    mutationFn: (product: ProductData) => getData(postProduct(product)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKeys.products] });
      onClose();
    },
  });

  return (
    <form onSubmit={handleSubmit((product) => mutation.mutate(product))}>
      <label>
        Название
        <input {...register("name")} />
      </label>
      <p>{errors.name?.message}</p>

      <label>
        Цена для оптовика
        <input type="number" step="0.01" {...register("wholesalePrice", { valueAsNumber: true })} />
      </label>
      <p>{errors.wholesalePrice?.message}</p>

      <label>
        Цена для магазина
        <input type="number" step="0.01" {...register("retailPrice", { valueAsNumber: true })} />
      </label>
      <p>{errors.retailPrice?.message}</p>

      {mutation.isError && <p>Не удалось сохранить</p>}
      <button disabled={mutation.isPending}>Сохранить</button>
      <button type="button" onClick={onClose}>
        Отмена
      </button>
    </form>
  );
}
```

Это упрощённый пример. В настоящем экране будут ещё пауза 300 мс у поиска, «Загрузить ещё», поле цвета и готовые детали из `shared/ui`.

**Правила:**

1. Один компонент, один файл, `export default function`. Двойные кавычки.
2. Данные сервера берём через `useQuery`, меняем через `useMutation`. В Zustand их не кладём.
3. Zustand в трёх местах: кто вошёл (`userStore.ts`), чек кассы (`cartStore.ts`) и сообщение (`toastStore.ts`) **(моё)**.
4. Открыто ли окно, храним в `useState`. Поиск, вкладку и месяц храним в адресе страницы.
5. Деньги и даты показываем только через `format.ts`.
6. Цвета берём из `index.css`: пишем `bg-panel`, а не `bg-[#11181e]`.
7. Без `any`: на это смотрит преподаватель.
8. Новый общий файл создаём, только когда одно и то же понадобилось второй раз.

## 7. Как работает вход

1. `Login.tsx` зовёт Server Action `login`. Сервер отдаёт два токена и пользователя.
2. `login` кладёт их в cookies `httpOnly`: код в браузере их не видит.
3. `proxy.ts` смотрит cookie `user` до открытия страницы и решает, куда можно.
4. `request.ts` берёт токен из cookie и добавляет к каждому запросу.
5. Backend ответил 401: `request.ts` один раз делает refresh, сохраняет оба новых токена и повторяет запрос. Старый refresh-токен больше не работает. Не вышло, значит на `/login`.
6. Выход: `logout` сообщает backend, стирает cookies, страница загружается заново. Чек и старые данные пропадают сами.

Страница оптовика работает без токена, поэтому в `public-order/actions.ts` берём `send`, а не `request`.

## 8. Что обновить после действия

В проекте проще: после любого сохранения пишем `invalidateQueries()` без имени, и всё открытое обновляется само. Таблица ниже показывает, что меняется.

| Действие                          | Обновить                                                       |
| --------------------------------- | -------------------------------------------------------------- |
| Приход                            | products, movements, receipts, dashboard                       |
| Передача                          | products, movements, shops, shipments                          |
| Продажа                           | posProducts, sales                                             |
| Отгрузка                          | orders, products, movements, wholesalers, shipments, dashboard |
| Оплата                            | wholesalers, payments, dashboard                               |
| Завершить или отменить заказ      | orders, wholesalers, dashboard                                 |
| Добавить или изменить что-то одно | только это: products, shops, cashiers, wholesalers или links   |
| Бонус: запрос на возврат          | returns, sales                                                 |
| Бонус: решение по возврату        | все сразу: `invalidateQueries()` без имени                     |

Ещё два имени: `publicLink` для страницы оптовика и `batches` для бонуса.

Число новых заказов в меню приходит вместе с `dashboard`. Поэтому `AdminLayout.tsx` берёт `getDashboard` из `features/dashboard`. Это единственный файл в `shared`, который смотрит в `features`.

## 9. Команды

| Команда         | Что делает                       |
| --------------- | -------------------------------- |
| `npm run dev`   | запускает проект                 |
| `npm run lint`  | ищет ошибки в коде               |
| `npm run build` | проверяет типы и собирает проект |

Адрес backend лежит в `.env`. Сначала запускаем backend файлом `start-backend.cmd` в `Desktop/sklad-backend`, потом наш проект.

## 10. Где мы отступили от ТЗ преподавателя

- **Дизайн свой, «Ангар»**, а не вариант А из Figma. Функции все те же. За похожесть на макет дают до 10 баллов вместе с адаптивом, поэтому сначала спрашиваем преподавателя.
- **Next.js вместо Vite и React Router.** Cookies, Server Actions и proxy вместо `localStorage`, axios в браузере и `CheckRole`. Спрашиваем преподавателя, `TZ.md`, раздел 13.
- MSW (поддельный сервер) не ставим: есть настоящий backend.
- `Table`, `Select` и `PublicLayout` отдельно не делаем. Хватает обычных `<table>` и `<select>`, а у оптовика нет меню.
