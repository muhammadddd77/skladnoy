# Архитектура «Склад и продажи»

Где лежит каждый файл и зачем он нужен. Что делать и в каком порядке, написано в `TZ.md`, раздел 2.

- **Сейчас:** все папки и файлы созданы, файлы пустые. Заполняем их по шагам из `TZ.md`.
- **Дизайн:** «Ангар», картинка `design/glavnaya.png`. Цвета и шрифт в `TZ.md`, раздел 3.
- **Код:** как в `home-work2-for-react/react2`, просто и без лишнего.
- **Backend не трогаем.** Нет нужного запроса: останавливаемся и говорим об этом.

## 1. Как всё связано

```
Страница            api.ts              client.ts             Backend
Products.tsx   →    getProducts()   →   добавляет токен   →   GET /products
показывает     ←    отдаёт данные   ←                     ←   отвечает
```

Страница не знает адрес сервера. `api.ts` не знает, как выглядит страница. Поэтому ошибку легко найти: не так выглядит, значит смотрим страницу, не те данные, значит смотрим `api.ts`.

## 2. Главные папки

```
src/
  main.tsx       запуск проекта
  index.css      цвета и шрифт «Ангара»
  3d/            3D-картинки
  app/           адреса страниц и проверка роли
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
| `hangar.webp`     | Черновик склада для главной и верхней полосы      |
| `auth-back.webp`  | Вход на ноутбуке: стеллажи сзади                  |
| `auth-front.webp` | Вход на ноутбуке: коробки спереди, фон прозрачный |
| `auth-phone.webp` | Вход на телефоне                                  |

Сюда же потом лягут остальные 3D-картинки. Только реалистичные, как фото. Требования в `TZ.md`, раздел 3.

### `app`

| Файл            | Что делает                                                               |
| --------------- | ------------------------------------------------------------------------ |
| `App.tsx`       | Все адреса: какой адрес открывает какую страницу                         |
| `CheckRole.tsx` | Не вошёл: отправляет на `/login`. Чужая роль: отправляет на `/forbidden` |

### `shared`

| Файл                     | Что делает                                                 |
| ------------------------ | ---------------------------------------------------------- |
| `api/client.ts`          | Настройка axios: адрес сервера, токен, refresh, выход      |
| `api/types.ts`           | Все типы данных. Копируем из ТЗ преподавателя, раздел 5    |
| `api/queryKeys.ts`       | Имена данных для `useQuery`, чтобы не ошибиться в слове    |
| `lib/format.ts`          | Деньги `1 006,00 $`, количество `40 шт`, дата `31.10.2026` |
| `lib/errors.ts`          | Достаёт из ошибки сервера понятный текст                   |
| `lib/userStore.ts`       | Кто вошёл (Zustand)                                        |
| `ui/Button.tsx`          | Кнопка                                                     |
| `ui/Input.tsx`           | Поле с подписью и ошибкой                                  |
| `ui/Modal.tsx`           | Окно поверх страницы                                       |
| `ui/Confirm.tsx`         | Окно с вопросом «Точно отменить заказ?»                    |
| `ui/Badge.tsx`           | Статус: «Новый», «Отправлен», «Долга нет»                  |
| `ui/Loading.tsx`         | Серые блоки, пока данные грузятся                          |
| `ui/ErrorBox.tsx`        | Текст ошибки и «Повторить»                                 |
| `ui/Empty.tsx`           | «Пока пусто» и кнопка первого шага                         |
| `ui/Soon.tsx`            | «Этот экран ещё не готов», пока страницы нет               |
| `layout/AdminLayout.tsx` | Меню админа слева                                          |
| `layout/PosLayout.tsx`   | Шапка кассира                                              |

### `features`

В каждой папке есть два одинаковых файла: `api.ts` (запросы этой темы) и `index.ts` (что можно брать другим папкам). Остальные файлы:

| Папка          | По-русски          | Файлы                                                                                                                                                                                           |
| -------------- | ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auth`         | Вход               | `AuthLayout.tsx` общий вид: 3D-склад и стекло, `Login.tsx` вход, `Register.tsx` регистрация, `schema.ts` проверка форм, `FlyingLetters.tsx` буквы вылетают из поля, `Forbidden.tsx` нет доступа |
| `dashboard`    | Главная            | `Dashboard.tsx` страница. Её части: `Hero.tsx` заголовок, месяц и кнопки, `Numbers.tsx` числа и долг, `IncomeChart.tsx` график, `NewOrders.tsx` новые заказы, `NewReturns.tsx` возвраты, `TopProducts.tsx` топ товаров                  |
| `products`     | Товары             | `Products.tsx` список, `ProductPage.tsx` один товар, `ProductForm.tsx` окно товара, `ProductSelect.tsx` поиск и выбор товара                                                                    |
| `receipts`     | Приход             | `NewReceipt.tsx` новый приход. Его части: `ReceiptItems.tsx` товары, `ReceiptExpenses.tsx` расходы. `countReceipt.ts` расчёт, `ReceiptPage.tsx` готовый приход                                  |
| `transfer`     | Выход со склада    | `Transfer.tsx` отправить товар в магазин                                                                                                                                                        |
| `shipments`    | Накладные          | `ShipmentPage.tsx` одна накладная, `Shipments.tsx` список (бонус)                                                                                                                               |
| `shops`        | Магазины и кассиры | `Shops.tsx` страница, `ShopForm.tsx` окно магазина, `CashierForm.tsx` окно кассира                                                                                                              |
| `orders`       | Заказы             | `Orders.tsx` список, `OrderPage.tsx` один заказ                                                                                                                                                 |
| `wholesalers`  | Оптовики и долги   | `Wholesalers.tsx` список, `WholesalerPage.tsx` один оптовик, `WholesalerForm.tsx` окно оптовика, `PaymentForm.tsx` внести оплату                                                                |
| `links`        | Ссылки на заказ    | `Links.tsx` список, `LinkForm.tsx` новая ссылка                                                                                                                                                 |
| `pos`          | Касса              | `Pos.tsx` продажа, `Cart.tsx` чек, `cartStore.ts` что лежит в чеке (Zustand), `MySales.tsx` мои продажи                                                                                         |
| `public-order` | Страница оптовика  | `PublicOrder.tsx` заказ по ссылке, `OrderSent.tsx` заказ отправлен                                                                                                                              |
| `returns`      | Возвраты (бонус)   | `Returns.tsx` решение админа, `PosReturns.tsx` запрос кассира                                                                                                                                   |
| `batches`      | Партии (бонус)     | `Batches.tsx` список партий                                                                                                                                                                     |

**Одно правило:** из чужой папки `features` берём только через её `index.ts`. Это требует ТЗ преподавателя.

```ts
// Правильно
import { ProductSelect } from "../products";
// Неправильно
import ProductSelect from "../products/ProductSelect";
```

## 4. Адреса страниц

| Адрес              | Кто     | Файл в `src/features/`           |
| ------------------ | ------- | -------------------------------- |
| `/login`           | все     | `auth/Login.tsx`                 |
| `/register`        | все     | `auth/Register.tsx`              |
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

У `/login`, `/register` и `/forbidden` общий вид. В `App.tsx` они лежат в группе: `<Route element={<AuthLayout />}>` без адреса. Это то же самое, что папка `( )` в Next.js.

## 5. Какой запрос в каком файле

Здесь все запросы из ТЗ преподавателя. Название функции пишем такое же.

| Файл                   | Функция                  | Запрос                                   |
| ---------------------- | ------------------------ | ---------------------------------------- |
| `shared/api/client.ts` | `refreshTokens`          | `POST /auth/refresh`                     |
| `shared/api/client.ts` | `logout`                 | `POST /auth/logout`                      |
| `auth/api.ts`          | `login`                  | `POST /auth/login`                       |
| `dashboard/api.ts`     | `getDashboard`           | `GET /reports/dashboard`                 |
| `products/api.ts`      | `getProducts`            | `GET /products`                          |
| `products/api.ts`      | `getProduct`             | `GET /products/:id`                      |
| `products/api.ts`      | `getMovements`           | `GET /products/:id/movements`            |
| `products/api.ts`      | `postProduct`            | `POST /products`                         |
| `products/api.ts`      | `patchProduct`           | `PATCH /products/:id`                    |
| `receipts/api.ts`      | `getReceipt`             | `GET /receipts/:id`                      |
| `receipts/api.ts`      | `postReceipt`            | `POST /receipts`                         |
| `transfer/api.ts`      | `postTransfer`           | `POST /shipments/transfer`               |
| `shipments/api.ts`     | `getShipment`            | `GET /shipments/:id`                     |
| `shops/api.ts`         | `getShops`               | `GET /shops`                             |
| `shops/api.ts`         | `postShop`               | `POST /shops`                            |
| `shops/api.ts`         | `patchShop`              | `PATCH /shops/:id`                       |
| `shops/api.ts`         | `getCashiers`            | `GET /cashiers`                          |
| `shops/api.ts`         | `postCashier`            | `POST /cashiers`                         |
| `shops/api.ts`         | `patchCashier`           | `PATCH /cashiers/:id`                    |
| `orders/api.ts`        | `getOrders`              | `GET /orders`                            |
| `orders/api.ts`        | `getOrder`               | `GET /orders/:id`                        |
| `orders/api.ts`        | `shipOrder`              | `POST /orders/:id/ship`                  |
| `orders/api.ts`        | `completeOrder`          | `POST /orders/:id/complete`              |
| `orders/api.ts`        | `cancelOrder`            | `POST /orders/:id/cancel`                |
| `wholesalers/api.ts`   | `getWholesalers`         | `GET /wholesalers`                       |
| `wholesalers/api.ts`   | `getWholesaler`          | `GET /wholesalers/:id`                   |
| `wholesalers/api.ts`   | `getWholesalerShipments` | `GET /wholesalers/:id/shipments`         |
| `wholesalers/api.ts`   | `getPayments`            | `GET /wholesalers/:id/payments`          |
| `wholesalers/api.ts`   | `postWholesaler`         | `POST /wholesalers`                      |
| `wholesalers/api.ts`   | `patchWholesaler`        | `PATCH /wholesalers/:id`                 |
| `wholesalers/api.ts`   | `postPayment`            | `POST /wholesalers/:id/payments`         |
| `links/api.ts`         | `getLinks`               | `GET /order-links`                       |
| `links/api.ts`         | `postLink`               | `POST /order-links`                      |
| `links/api.ts`         | `patchLink`              | `PATCH /order-links/:id`                 |
| `pos/api.ts`           | `getPosProducts`         | `GET /pos/products`                      |
| `pos/api.ts`           | `getSales`               | `GET /pos/sales`                         |
| `pos/api.ts`           | `postSale`               | `POST /pos/sales`                        |
| `public-order/api.ts`  | `getPublicLink`          | `GET /public/order-links/:token`         |
| `public-order/api.ts`  | `postPublicOrder`        | `POST /public/order-links/:token/orders` |
| `shipments/api.ts`     | `getShipments`, бонус    | `GET /shipments`                         |
| `batches/api.ts`       | `getBatches`, бонус      | `GET /batches`                           |
| `returns/api.ts`       | `getReturns`, бонус      | `GET /returns`                           |
| `returns/api.ts`       | `approveReturn`, бонус   | `POST /returns/:id/approve`              |
| `returns/api.ts`       | `rejectReturn`, бонус    | `POST /returns/:id/reject`               |
| `returns/api.ts`       | `getPosReturns`, бонус   | `GET /pos/returns`                       |
| `returns/api.ts`       | `postPosReturn`, бонус   | `POST /pos/returns`                      |

**Не вызываем:** `GET /auth/me` (пользователь приходит вместе с токеном при входе) и `GET /receipts` (экрана со списком приходов в ТЗ нет).

**Длинные списки.** Сервер отдаёт их частями: `{ items, nextCursor }`.

- Товары: `useInfiniteQuery` и кнопка «Загрузить ещё», почти как `InfiniteTodos.tsx` в домашке.
- Остальные списки: функция `getAll(url)` из `client.ts` загружает все части сразу.

## 6. Как пишем код

Пример на товарах. Остальные темы пишем так же.

**Запросы, `api.ts`.** Обычные функции, как в `crud-tanstack-query/api/todo.ts`:

```ts
import { api } from "../../shared/api/client";
import type { List, Product, ProductInput } from "../../shared/api/types";

export async function getProducts(search: string, cursor?: string) {
  const { data } = await api.get<List<Product>>("/products", { params: { search, cursor } });
  return data;
}

export async function postProduct(product: ProductInput) {
  const { data } = await api.post<Product>("/products", product);
  return data;
}
```

**Страница, `Products.tsx`.** `useQuery` прямо в компоненте:

```tsx
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router";
import { queryKeys } from "../../shared/api/queryKeys";
import { getProducts } from "./api";
import ProductForm from "./ProductForm";

export default function Products() {
  const [open, setOpen] = useState(false);
  const [params, setParams] = useSearchParams();
  const search = params.get("search") || "";

  const { data, isError } = useQuery({
    queryKey: [queryKeys.products, search],
    queryFn: () => getProducts(search),
  });
  const products = data?.items;

  return (
    <div>
      <input value={search} onChange={(e) => setParams({ search: e.target.value })} aria-label="Поиск" />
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
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "../../shared/api/queryKeys";
import { postProduct } from "./api";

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
    mutationFn: postProduct,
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
3. Zustand только в двух местах, как в ТЗ: кто вошёл (`userStore.ts`) и чек кассы (`cartStore.ts`).
4. Открыто ли окно, храним в `useState`. Поиск, вкладку и месяц храним в адресе страницы.
5. Деньги и даты показываем только через `format.ts`.
6. Цвета берём из `index.css`: пишем `bg-panel`, а не `bg-[#11181e]`.
7. Без `any`: на это смотрит преподаватель.
8. Новый общий файл создаём, только когда одно и то же понадобилось второй раз.

## 7. Как работает вход

1. `Login.tsx` отправляет логин и пароль. Сервер отдаёт два токена и пользователя.
2. Кладём их в `localStorage`, пользователя ещё и в `userStore.ts`.
3. `client.ts` добавляет токен к каждому запросу.
4. Сервер ответил 401: `client.ts` один раз делает refresh, сохраняет оба новых токена и повторяет запрос. Старый refresh-токен больше не работает. Не вышло, значит выход.
5. Выход: очищаем `localStorage` и открываем `/login` через `window.location.href`. Страница загружается заново, поэтому чек и старые данные пропадают сами.

Страница оптовика работает без токена, поэтому в `public-order/api.ts` обычный `axios`, а не `client.ts`.

## 8. Что обновить после действия

В `onSuccess` пишем `invalidateQueries` для каждого имени из `queryKeys.ts`.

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
| Бонус: решение по возврату        | returns, products, movements, shops, dashboard                 |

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
- MSW (поддельный сервер) не ставим: есть настоящий backend.
- `Table`, `Select`, `Toast` и `PublicLayout` отдельно не делаем. Хватает обычных `<table>` и `<select>`, а у оптовика нет меню.
