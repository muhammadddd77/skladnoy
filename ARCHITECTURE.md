# Архитектура «Склад и продажи»

Где лежит каждый файл и зачем он нужен. Что делать и в каком порядке, написано в `TZ.md`, раздел 2.

- **Сейчас готово:** вход, главная, товары, приход, выход со склада, накладные, магазины и кассиры, оптовики, заказы, страница админа. Файлов со словом «потом» ещё нет, добавим их по шагам из `TZ.md`.
- **Проект на Next.js 16.** Пять главных вещей: cookies, React Hook Form, Zod, Server Actions и `proxy.ts`. До этого был Vite, копия лежит в `Desktop/internet-magazin-vite-kopiya`.
- **Код:** как в `home-work2-for-react/react2`, просто и без лишнего.
- **Дизайн:** «Ангар». Цвета и шрифт в `TZ.md`, раздел 3.
- **Backend** лежит отдельно, в `Desktop/sklad-backend`, и работает только на этом компьютере. Не хватает запроса: дописываем его там, чтобы он был виден в Swagger, и говорим об этом.

## 1. Как всё связано

**Открыл страницу:**

```
Браузер  →  proxy.ts           →  Shops.tsx  →  actions.ts   →  backend
            вошёл? роль?          страница      взятьМагазины()      GET /shops
            токен свежий?
```

**Нажал «Сохранить»:**

```
ShopForm.tsx  →  send(postShop(form))  →  actions.ts   →  backend
форма                                     postShop()      POST /shops
```

Страница не знает адрес сервера и токен. `actions.ts` не знает, как выглядит страница. Поэтому ошибку легко найти:

- не так выглядит: смотрим страницу и её файл `.css`;
- не те данные: смотрим `actions.ts`;
- не пускает или выкидывает на вход: смотрим `proxy.ts`.

Своего backend внутри проекта нет. Server Actions только передают запрос в `sklad-backend`.

## 2. Главные папки

```
src/
  proxy.ts       кто вошёл, куда ему можно, свежий ли токен
  3d/            3D-картинки
  app/           адреса страниц и цвета
  shared/        общее: нужно многим страницам
  features/      сам проект: одна тема, одна папка
```

**Куда положить новый файл?**

1. Нужен одной теме: в папку этой темы в `features`.
2. Нужен многим темам: в `shared`.
3. Это 3D-картинка: в `3d`.

Папки `app`, `shared` и `features` требует ТЗ преподавателя.

**Где лежит внешний вид?** Файл `.css` стоит рядом со своей страницей: `features/shops/shops.css`. Цвета и `panel`, `title` в `app/index.css`, кнопки, поля и окна в `shared/ui/ui.css`, таблицы в `shared/ui/list.css`. Все файлы `.css` подключены в `app/layout.tsx`. Короткие классы Tailwind (`flex`, `text-gray`) стоят прямо в `.tsx`, всё длинное вынесено в `.css`. У `orders` и `wholesalers` своего `.css` нет.

## 3. Карта всех файлов

### `3d`

| Файл                          | Что это                                                         |
| ----------------------------- | --------------------------------------------------------------- |
| `auth-back.webp`              | Стеллажи: вход, фон админки, главная и 404                      |
| `auth-front.webp`             | Вход на ноутбуке: коробки спереди, фон прозрачный               |
| `auth-phone.webp`             | Вход на телефоне                                                |
| `rack.webp`                   | Товары: одно место на стеллаже                                  |
| `rack-boxes.webp`             | 12 коробок для стеллажа, все в одной картинке                   |
| `pallet.webp`                 | Товар, новый и готовый приход: поддон на складе                 |
| `pallet-boxes.webp`           | 16 коробок для поддона, все в одной картинке                    |
| `dock.webp`                   | Приходы: ворота склада                                          |
| `orders.webp`                 | Заказы: коробки ждут отправки                                   |
| `road.webp`                   | Накладные: проход, по которому уезжает товар                    |
| `high.webp`, `low.webp`       | Оптовики и страница админа: проход сверху и снизу               |
| `shop1.webp`, `shop2.webp`    | Магазины: полки с посудой                                       |
| `cart.webp`                   | Тележка с коробками: сообщение, 404 и загрузка                  |
| `sun.webp`, `black-hole.webp` | Солнце и чёрная дыра в кнопке темы. Файлы `-still` без движения |
| `polet.mp4`                   | Пролёт через склад после входа                                  |
| `rolik.mp4`                   | Ролик в сообщении: тележка везёт коробки на склад               |
| `rolik.webp`                  | Кадр ролика, если в компьютере выключена анимация               |

Сюда же потом лягут остальные 3D-картинки. Только реалистичные, как фото. Требования в `TZ.md`, раздел 3.

### `app`

Одна папка это один адрес. В `page.tsx` почти ничего нет: только какую страницу из `features` показать.

| Файл                             | Что делает                                                            |
| -------------------------------- | --------------------------------------------------------------------- |
| `layout.tsx`                     | Шрифты, тема, все файлы `.css` и сообщение после сохранения           |
| `index.css`                      | Цвета и то, что есть на каждой странице: `title`, `panel`, `page-top` |
| `not-found.tsx`, `not-found.css` | Страница 404                                                          |
| `(auth)/`                        | `login` и `forbidden`, общий вид со складом                           |
| `(admin)/`                       | Все страницы админа с меню слева                                      |
| `pos/`                           | Страница кассира                                                      |
| `z/[token]/`                     | Страница оптовика                                                     |

Папка в скобках `( )` в адрес не попадает: `(admin)/products` это `/products`. Папка `[id]` это любой номер: `/products/15`. Файл `pdf/route.tsx` отдаёт PDF: `/receipts/15/pdf`.

### `shared`

| Файл | Что делает |
| --- | --- |
| `api/api.ts` | `api`: axios с адресом backend и токеном. `взятьСтраницы`: несколько частей длинного списка. `взятьВсе`: весь список |
| `api/getError.ts` | Ошибка backend в простой текст. 401 ведёт на `/logout`, 403 на `/forbidden` |
| `api/send.ts` | Зовёт Server Action из формы или кнопки. Нет сети: вернёт «Нет связи с сервером» |
| `api/getNewTokens.ts` | Меняет старый токен на новый. Пять запросов сразу получат один и тот же ответ |
| `api/cookieSettings.ts` | Настройки cookies: `httpOnly` и сколько они живут |
| `api/types.ts` | Все типы данных. Копируем из ТЗ преподавателя, раздел 5 |
| `lib/format.ts` | Деньги `1 006,00 $`, количество `40 шт`, дата `31.10.2026` |
| `lib/numbers.ts` | Текст из поля в число: `6,40` и `6.40` |
| `lib/getSum.ts` | Складывает числа из списка |
| `lib/noConnection.ts` | Текст «Нет связи с сервером» |
| `lib/phone.ts` | Телефон: проверка номера и показ с пробелами |
| `lib/getHistory.ts` | Накладные и оплаты оптовика подряд, долг после каждой строки |
| `lib/toastStore.ts` | `showToast(title, text)` показывает сообщение (Zustand) |
| `ui/Button.tsx` | Янтарная кнопка |
| `ui/CancelButton.tsx` | «Отмена»: спросит, если что-то уже введено |
| `ui/Input.tsx` | Поле с подписью и ошибкой |
| `ui/PasswordInput.tsx` | Поле пароля с глазом |
| `ui/TextArea.tsx` | Большое поле для текста |
| `ui/Select.tsx` | Выбор из списка с подписью и ошибкой |
| `ui/Cell.tsx` | Маленькое поле в строке таблицы и ошибка под ним |
| `ui/Search.tsx` | Поле поиска, хранит текст в адресе страницы |
| `ui/MoreButton.tsx` | «Загрузить ещё» |
| `ui/Modal.tsx` | Окно поверх страницы |
| `ui/Confirm.tsx` | Окно с вопросом: «Отключить кассира?» |
| `ui/Badge.tsx` | Цветная метка: «Может войти», «Отключён» |
| `ui/Loading.tsx` | Тележка едет, пока данные грузятся |
| `ui/ErrorBox.tsx` | Текст ошибки и «Повторить» |
| `ui/Glass.tsx` | Liquid Glass поверх фото: числа на главной |
| `ui/Field.tsx` | Подпись, поле и ошибка. На нём стоят `Input`, `Select`, `TextArea` |
| `ui/Hall.tsx` | Фото склада сверху страницы и текст на нём. Вид в `hall.css` |
| `ui/Paper.tsx` | Белый лист: накладная и прайс. Вид в `paper.css` |
| `ui/Boxes.tsx` | Коробки падают на поддон или стеллаж, сколько их, говорит `count` |
| `ui/Toast.tsx` | Сообщение после сохранения. Вид в `toast.css` |
| `layout/AdminLayout.tsx` | Меню админа слева. Вид в `menu.css` |
| `layout/MenuLink.tsx` | Один пункт меню, сам знает, выбран ли он |
| `layout/PosLayout.tsx` | Шапка кассира, в ней вкладки `PosTabs.tsx`. Вид в `pos.css` |
| `layout/Refresh.tsx` | Обновляет числа, когда вернулись на вкладку сайта |
| `lib/getQr.ts` | Рисует QR из кода товара, для страницы и для наклеек |
| `lib/isInternet.ts` | Открыли сайт через адрес из интернета или нет |

### `features`

Почти в каждой папке есть `actions.ts` (запросы этой темы), `index.ts` (что можно брать другим папкам) и часто файл `.css` с её видом. Где есть форма, там ещё `schema.ts`: правила полей. Остальные файлы:

| Папка | По-русски | Файлы |
| --- | --- | --- |
| `auth` | Вход | `AuthLayout.tsx` 3D-склад и стекло, `Login.tsx` вход, `LoginSuccess.tsx` галочка после входа, `Flight.tsx` пролёт через склад, `Forbidden.tsx` нет доступа, `ExitButton.tsx` кнопка «Выйти», `getUser.ts` кто вошёл |
| `theme` | День и ночь | `ThemeButton.tsx` кнопка, `fire.ts` запускает огонь, `fireShape.ts` считает его форму, `sparks.ts` искры, `drawFire.ts` рисует, `theme.ts` запоминает выбор, `getTheme.ts` читает его, `theme.css` анимация и цвета светлой темы |
| `dashboard` | Главная | `Dashboard.tsx` страница. Её части: `HomePhoto.tsx` склад сверху, `Hero.tsx` месяц и кнопки, `MonthNumbers.tsx` берёт данные месяца, `Numbers.tsx` числа и долг, `Money.tsx` сумма поднимается от нуля, `IncomeChart.tsx` срок и загрузка года, `IncomeSum.tsx` суммы над графиком, `IncomeLine.tsx` сам график, `countIncome.ts` готовит дни для графика и складывает их, `NewOrders.tsx` новые заказы, `NewReturns.tsx` и `ReturnList.tsx` возвраты, `TopProducts.tsx` топ товаров |
| `products` | Товары | `Products.tsx` список, `ProductRack.tsx` стеллаж с коробками, `ProductTable.tsx` таблица, `ProductStock.tsx` остаток, «мало» и «нет», `ProductButton.tsx` кнопка открывает окно, `ProductForm.tsx` окно товара, `ProductFields.tsx` его поля, `ProductNow.tsx` остатки и цены в этом окне, `PhotoField.tsx` добавить или изменить фото, `photo.ts` найти фото и сохранить. `ProductPage.tsx` один товар, его части: `ProductPlaces.tsx` где лежит, `ProductPrices.tsx` цены, `ProductQr.tsx` QR и наклейки, `ProductBatches.tsx` партии, `ProductMovements.tsx` история. `ProductName.tsx` фото или буква и название, `ProductSelect.tsx` поиск товара для прихода и передачи |
| `admin` | Страница админа | `Admin.tsx` кто вошёл, что ждёт решения, выход |
| `receipts` | Приход | `NewReceipt.tsx` новый приход, его части: `ReceiptItems.tsx` товары, `ReceiptExpenses.tsx` расходы, `ReceiptTotal.tsx` итог и кнопка. `countReceipt.ts` расчёт, `Receipts.tsx` список, `ReceiptPage.tsx` готовый приход, `ReceiptBatches.tsx` его партии |
| `transfer` | Выход со склада | `TransferPage.tsx` страница, `Transfer.tsx` форма, `ShopChoice.tsx` выбор магазина, `TransferItems.tsx` таблица товаров, `TransferTotal.tsx` итог и кнопка, `countTransfer.ts` количество и сумма |
| `shipments` | Накладные | `Shipments.tsx` страница списка, `ShipmentTable.tsx` таблица, `ShipmentPage.tsx` одна накладная, `ShipmentSheet.tsx` белый лист, `getMailText.ts` текст накладной для письма |
| `shops` | Магазины и кассиры | `Shops.tsx` страница, `ShopCard.tsx` карточка магазина, `ShopButton.tsx` и `ShopForm.tsx` окно магазина, `CashierTable.tsx` кассиры, `CashierButton.tsx` и `CashierForm.tsx` окно кассира |
| `mail` | Письма через Gmail | `MailButton.tsx` кнопка, `MessageButtons.tsx` WhatsApp и SMS с готовым номером и текстом, `MailForm.tsx` окно, `schema.ts` проверка полей, `actions.ts` отправка, `getFiles.tsx` PDF к письму: накладная или квитанция, `cleanText.ts` меняет особые пробелы на обычные |
| `pdf` | Файлы для скачивания | `ReceiptPdf.tsx` приход, `ShipmentPdf.tsx` накладная, `downloadPdf.ts` отдаёт файл, `PaymentPdf.tsx` квитанция об оплате, `LabelsPdf.tsx` наклейки с QR, `styles.ts` вид, `Onest-*.ttf` шрифт |
| `orders` | Заказы | `Orders.tsx` страница списка, `OrderTable.tsx` таблица, `OrderPage.tsx` один заказ, `OrderItems.tsx` товары заказа, `OrderActions.tsx` отправить, завершить, отменить, `OrderBadge.tsx` статус, `OrderSteps.tsx` путь заказа из трёх полос |
| `wholesalers` | Оптовики и долги | `Wholesalers.tsx` страница списка, `WholesalerTable.tsx` таблица, `WholesalerButton.tsx` и `WholesalerForm.tsx` окно, `WholesalerPage.tsx` один оптовик, `History.tsx` накладные и оплаты в одной таблице, `HistoryRow.tsx` одна строка этой таблицы, `PaymentForm.tsx` внести оплату, `getMailText.ts` письма и сообщения о долге и об оплате |
| `returns` | Возвраты (бонус) | `Returns.tsx` страница, `NewReturns.tsx` ждут решения, `ReturnButtons.tsx` разрешить и отказать, `ReturnTable.tsx` решённые, `ReturnBadge.tsx` цветной статус. У кассира: `PosReturns.tsx` страница, `ReturnDate.tsx` день продажи, `SoldItems.tsx` что продал, `AskButton.tsx` и `AskForm.tsx` окно запроса, `MyRequests.tsx` мои запросы |
| `pos` | Касса | `Pos.tsx` берёт товары, `SaleScreen.tsx` экран продажи, `GoodsSearch.tsx` и `GoodsList.tsx` товары, `Cart.tsx` чек, `SoldCheck.tsx` «Продано», `cartStore.ts` что лежит в чеке (Zustand), `countCart.ts` строки чека, количество и сумма, `SellBar.tsx` нижняя полоса на телефоне, `Scanner.tsx` окно QR, `Camera.tsx` камера, `readQr.ts` читает QR, `MySales.tsx` мои продажи, `showSaleItems.ts` товары продажи в одну строку |
| `links` | Ссылки на заказ | `Links.tsx` страница, `LinkTable.tsx` список, `LinkForm.tsx` новая ссылка, `LinkTerms.tsx` срок, `LinkItems.tsx` товары и цены, `PriceSheet.tsx` белый прайс, `LinkReady.tsx` готовый адрес, `CopyButton.tsx` «Скопировать», `LinkSwitch.tsx` включить и отключить, `getSite.ts` адрес сайта для ссылки: из интернета или из Wi-Fi |
| `public-order` | Страница оптовика | `PublicOrder.tsx` берёт прайс по ссылке, `Opening.tsx` коробки падают на поддон, `OrderForm.tsx` весь заказ, `Good.tsx` товар с фото, `Quantity.tsx` кнопки количества, `OrderSheet.tsx` лист заказа, `OrderSent.tsx` заказ отправлен, `countOrder.ts` сумма, `getLinkError.ts` текст, если ссылка не работает |
| `batches` | Партии и движения (бонус) | `Batches.tsx` страница, `BatchFilters.tsx` выбор товара и дат, `BatchTable.tsx` таблица партий. Историю движения берёт из `products` |

**Одно правило:** из чужой папки `features` берём только через её `index.ts`. Это требует ТЗ преподавателя.

```ts
// Правильно
import { взятьМагазины } from "../shops";
// Неправильно
import { взятьМагазины } from "../shops/actions";
```

Напрямую берём только два файла: `auth/getUser.ts` и `theme/getTheme.ts`. Они читают cookies и работают только на сервере, а `index.ts` этих папок нужен и в браузере.

`internet.mjs` в корне проекта открывает прайсы для всех телефонов: `npm run internet`. Адрес он пишет в `site.txt`.

## 4. Адреса страниц

| Адрес | Кто | Файл в `src/features/` |
| --- | --- | --- |
| `/login` | все | `auth/Login.tsx` |
| `/logout` | все | страницы нет, отвечает `proxy.ts`: стирает cookies и ведёт на `/login` |
| `/forbidden` | все | `auth/Forbidden.tsx` |
| `/` | админ | `dashboard/Dashboard.tsx` |
| `/admin` | админ | `admin/Admin.tsx` |
| `/products` | админ | `products/Products.tsx` |
| `/products/:id` | админ | `products/ProductPage.tsx` |
| `/receipts` | админ | `receipts/Receipts.tsx` |
| `/receipts/new` | админ | `receipts/NewReceipt.tsx` |
| `/receipts/:id`, `/receipts/:id/pdf` | админ | `receipts/ReceiptPage.tsx`, `pdf/ReceiptPdf.tsx` |
| `/transfer` | админ | `transfer/TransferPage.tsx` |
| `/shipments` | админ | `shipments/Shipments.tsx` |
| `/shipments/:id`, `/shipments/:id/pdf` | админ | `shipments/ShipmentPage.tsx`, `pdf/ShipmentPdf.tsx` |
| `/shops` | админ | `shops/Shops.tsx` |
| `/pos` | кассир | `pos/Pos.tsx` |
| `/orders`, `/orders/:id` | админ | `orders/Orders.tsx`, `OrderPage.tsx` |
| `/wholesalers`, `/wholesalers/:id` | админ | `wholesalers/Wholesalers.tsx`, `WholesalerPage.tsx` |
| `/links` | админ | `links/Links.tsx` |
| `/pos/sales` | кассир | `pos/MySales.tsx` |
| `/products/labels` | админ | PDF: наклейки с QR для всех товаров, `pdf/LabelsPdf.tsx` |
| `/products/:id/labels` | админ | PDF: лист наклеек одного товара |
| `/z/:token` | оптовик, без входа | `public-order/PublicOrder.tsx` |
| `/photos/:id` | все, без входа | фото товара из папки `photos` |
| `/returns` | админ | `returns/Returns.tsx` |
| `/batches` | админ | `batches/Batches.tsx` |
| `/pos/returns` | кассир | `returns/PosReturns.tsx` |

## 5. Какой запрос в каком файле

**Уже есть:**

| Файл                     | Функция                   | Запрос                                               |
| ------------------------ | ------------------------- | ---------------------------------------------------- |
| `api/getNewTokens.ts`    | `обновитьТокены`             | `POST /auth/refresh`                                 |
| `auth/actions.ts`        | `войти`                   | `POST /auth/login`                                   |
| `auth/actions.ts`        | `выйти`                  | `POST /auth/logout`                                  |
| `dashboard/actions.ts`   | `взятьГлавную`, `взятьГод` | `GET /reports/dashboard`, для года 12 раз            |
| `products/actions.ts`    | `взятьТовары`             | `GET /products`                                      |
| `products/actions.ts`    | `взятьВсеТовары`          | `GET /products`, все страницы сразу                  |
| `products/actions.ts`    | `взятьТовар`              | `GET /products/:id`                                  |
| `products/actions.ts`    | `взятьДвижения`            | `GET /products/:id/movements`                        |
| `products/actions.ts`    | `создатьТовар`             | `POST /products`                                     |
| `products/actions.ts`    | `обновитьТовар`            | `PATCH /products/:id`                                |
| `receipts/actions.ts`    | `взятьПриходы`             | `GET /receipts`                                      |
| `receipts/actions.ts`    | `взятьПриход`              | `GET /receipts/:id`                                  |
| `receipts/actions.ts`    | `создатьПриход`             | `POST /receipts`                                     |
| `transfer/actions.ts`    | `создатьПередачу`            | `POST /shipments/transfer`                           |
| `shipments/actions.ts`   | `взятьНакладные`            | `GET /shipments`                                     |
| `shipments/actions.ts`   | `взятьНакладную`             | `GET /shipments/:id`                                 |
| `shops/actions.ts`       | `взятьМагазины`                | `GET /shops`                                         |
| `shops/actions.ts`       | `создатьМагазин`                | `POST /shops`                                        |
| `shops/actions.ts`       | `обновитьМагазин`               | `PATCH /shops/:id`                                   |
| `shops/actions.ts`       | `взятьКассиров`             | `GET /cashiers`                                      |
| `shops/actions.ts`       | `создатьКассира`             | `POST /cashiers`                                     |
| `shops/actions.ts`       | `обновитьКассира`            | `PATCH /cashiers/:id`                                |
| `orders/actions.ts`      | `взятьЗаказы`               | `GET /orders`                                        |
| `wholesalers/actions.ts` | `взятьОптовиков`          | `GET /wholesalers`                                   |
| `wholesalers/actions.ts` | `взятьОптовика`           | `GET /wholesalers/:id`                               |
| `mail/actions.ts`        | `послатьПисьмо`                | не backend, а Gmail; админа проверяет `GET /auth/me` |
| `returns/actions.ts`     | `взятьВозвраты`              | `GET /returns`                                       |
| `returns/actions.ts`     | `разрешитьВозврат`           | `POST /returns/:id/approve`                          |
| `returns/actions.ts`     | `отказатьВВозврате`            | `POST /returns/:id/reject`                           |
| `wholesalers/actions.ts` | `взятьНакладныеОптовика`  | `GET /wholesalers/:id/shipments`                     |
| `wholesalers/actions.ts` | `взятьОплаты`             | `GET /wholesalers/:id/payments`                      |
| `wholesalers/actions.ts` | `создатьОптовика`          | `POST /wholesalers`                                  |
| `wholesalers/actions.ts` | `обновитьОптовика`         | `PATCH /wholesalers/:id`                             |
| `wholesalers/actions.ts` | `создатьОплату`             | `POST /wholesalers/:id/payments`                     |
| `orders/actions.ts`      | `взятьЗаказ`                | `GET /orders/:id`                                    |
| `orders/actions.ts`      | `отгрузитьЗаказ`               | `POST /orders/:id/ship`                              |
| `orders/actions.ts`      | `завершитьЗаказ`           | `POST /orders/:id/complete`                          |
| `orders/actions.ts`      | `отменитьЗаказ`             | `POST /orders/:id/cancel`                            |

**Ссылки, касса, страница оптовика, партии и возвраты кассира:**

| Файл                      | Функция                | Запрос                                   |
| ------------------------- | ---------------------- | ---------------------------------------- |
| `links/actions.ts`        | `взятьСсылки`             | `GET /order-links`                       |
| `links/actions.ts`        | `создатьСсылку`             | `POST /order-links`                      |
| `links/actions.ts`        | `обновитьСсылку`            | `PATCH /order-links/:id`                 |
| `pos/actions.ts`          | `взятьТоварыКассы`       | `GET /pos/products`                      |
| `pos/actions.ts`          | `взятьПродажи`             | `GET /pos/sales`                         |
| `pos/actions.ts`          | `создатьПродажу`             | `POST /pos/sales`                        |
| `public-order/actions.ts` | `взятьПрайс`        | `GET /public/order-links/:token`         |
| `public-order/actions.ts` | `создатьЗаказ`      | `POST /public/order-links/:token/orders` |
| `batches/actions.ts`      | `взятьПартии`, бонус    | `GET /batches`                           |
| `returns/actions.ts`      | `взятьВозвратыКассы`        | `GET /pos/returns`                       |
| `returns/actions.ts`      | `создатьВозврат`           | `POST /pos/returns`                      |

**Длинные списки.** Сервер отдаёт их частями: `{ items, nextCursor }`.

- Товары и история движения: функция `взятьСтраницы`. Сколько частей показать, написано в адресе, `?pages=2`. Кнопка `MoreButton` прибавляет единицу. Заказы, накладные и история оптовика берутся целиком, а на экран идут первые `pages * 20` строк: так работает поиск, которого нет на сервере.
- Остальные списки: функция `взятьВсе` загружает все части сразу.

## 6. Как пишем код

**Имена.** Функции называем по-русски: `посчитатьЧек`, `взятьМагазины`, `сохранитьПриход`. Папки, файлы, компоненты и переменные остаются на английском. Компонент тоже функция, но React принимает его только с большой латинской буквы: `ShopCard`.

Пример на магазинах, папка `features/shops`. Остальные темы пишем так же.

**1. Запросы, `actions.ts`.** Первая строка `"use server"`: эти функции работают на нашем сервере, а не в браузере.

```ts
"use server";

import { revalidatePath } from "next/cache";
import { api, взятьВсе } from "../../shared/api/api";
import { взятьОшибку } from "../../shared/api/getError";
import type { Answer, Shop, ShopInput } from "../../shared/api/types";

export async function взятьМагазины(): Promise<Answer<Shop[]>> {
  try {
    const data = await взятьВсе<Shop>("/shops");
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

export async function создатьМагазин(shop: ShopInput): Promise<Answer<Shop>> {
  try {
    const { data } = await api.post<Shop>("/shops", shop);
    revalidatePath("/", "layout");
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}
```

Как в домашке: `try`, запрос через axios, `catch`. Получилось: возвращаем `data`. Не получилось: `взятьОшибку` возвращает `error` с текстом. После сохранения `revalidatePath` обновляет всё, что открыто.

**2. Адрес, `app/(admin)/shops/page.tsx`.**

```tsx
import { Shops } from "../../../features/shops";

export default function Page() {
  return <Shops />;
}
```

**3. Страница, `Shops.tsx`.** Хуков нет, `"use client"` нет. Данные ждём через `await`, а пока их нет, `Suspense` показывает `Loading`.

```tsx
import { Suspense } from "react";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import { взятьМагазины } from "./actions";
import ShopButton from "./ShopButton";
import ShopCard from "./ShopCard";

async function ShopList() {
  const { data, error } = await взятьМагазины();

  if (!data) return <ErrorBox text={error} />;
  if (data.length === 0) return <p>Магазинов пока нет</p>;

  return data.map((shop) => <ShopCard key={shop.id} shop={shop} />);
}

export default function Shops() {
  return (
    <>
      <h1 className="title">Магазины</h1>
      <ShopButton className="button">Магазин</ShopButton>
      <Suspense fallback={<Loading />}><ShopList /></Suspense>
    </>
  );
}
```

**4. Кнопка с окном, `ShopButton.tsx`.** Здесь нужен `useState`, поэтому первая строка `"use client"`.

```tsx
"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import ShopForm from "./ShopForm";

type Props = {
  className: string;
  children: ReactNode;
};

export default function ShopButton({ className, children }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)} className={className}>{children}</button>
      {open && <ShopForm onClose={() => setOpen(false)} />}
    </>
  );
}
```

**5. Правила полей, `schema.ts`.**

```ts
import { z } from "zod";

export const shopSchema = z.object({
  name: z.string().trim().min(1, "Введите название").max(120, "Не больше 120 букв"),
  address: z.string().trim().max(200, "Слишком длинный адрес"),
});

export type ShopData = z.infer<typeof shopSchema>;
```

**6. Форма, `ShopForm.tsx`.** React Hook Form проверяет поля по `schema.ts`, потом `отправить` зовёт Server Action.

```tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { отправить } from "../../shared/api/send";
import { useToastStore } from "../../shared/lib/toastStore";
import Button from "../../shared/ui/Button";
import Input from "../../shared/ui/Input";
import Modal from "../../shared/ui/Modal";
import { создатьМагазин } from "./actions";
import { shopSchema } from "./schema";
import type { ShopData } from "./schema";

export default function ShopForm({ onClose }: { onClose: () => void }) {
  const showToast = useToastStore((state) => state.showToast);

  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(shopSchema),
    defaultValues: { name: "", address: "" },
  });

  async function сохранитьМагазин(form: ShopData) {
    const { data, error } = await отправить(создатьМагазин(form));
    if (!data) return setError("root", { message: error });

    showToast("Магазин открыт", data.name);
    onClose();
  }

  return (
    <Modal title="Новый магазин" onClose={onClose}>
      <form onSubmit={handleSubmit(сохранитьМагазин)} noValidate>
        <Input label="Название" error={errors.name?.message} {...register("name")} />
        <Input label="Адрес, если есть" error={errors.address?.message} {...register("address")} />

        <p role="alert" className="text-sm text-error">{errors.root?.message}</p>
        <Button disabled={isSubmitting}>Сохранить магазин</Button>
      </form>
    </Modal>
  );
}
```

Примеры чуть короче настоящих файлов: там ещё значки, «Изменить» и кассиры.

**Правила:**

1. Один компонент, один файл, `export default function`. Двойные кавычки. Комментариев в коде нет.
2. Страница сама берёт данные через `await`. Хуки и `"use client"` только там, где без них никак: кнопка, поле, окно.
3. Из браузера Server Action зовём через `отправить`. Ошибку показываем рядом с формой, форма не стирается.
4. Zustand только для сообщения (`toastStore.ts`), потом ещё для чека кассы (`cartStore.ts`).
5. Открыто ли окно, храним в `useState`. Поиск, вкладку, месяц и «Загрузить ещё» храним в адресе страницы.
6. Деньги и даты показываем только через `format.ts`.
7. Цвета берём из `index.css`: пишем `text-gray`, а не `text-[#aab5bd]`.
8. Без `any`: на это смотрит преподаватель.
9. Новый общий файл создаём, только когда одно и то же понадобилось второй раз.

## 7. Как работает вход

1. `Login.tsx` зовёт Server Action `войти`. Backend отдаёт два токена и пользователя.
2. `войти` кладёт их в cookies `httpOnly`: код в браузере их не видит.
3. `proxy.ts` работает до открытия каждой страницы:
   - cookie `user` нет: на `/login`. Чужая роль: на `/forbidden`;
   - cookie `accessToken` есть: добавляет токен к запросу;
   - cookie `accessToken` пропала, она живёт 10 минут: берёт у backend новые токены и кладёт их в cookies.
4. `api.ts` берёт токен из запроса и передаёт его backend.
5. Backend ответил 401: `getError.ts` ведёт на `/logout`.
6. `/logout` стирает cookies и ведёт на `/login`. Иногда Next сам спрашивает этот адрес не как страницу, а как данные. Тогда `proxy.ts` отвечает пустым, и Next открывает `/logout` обычным способом. Для этого там проверка `text/html`.
7. Кнопка «Выйти»: `выйти` сообщает backend, потом открывается `/logout`.

Страница оптовика работает без токена, поэтому `proxy.ts` её не проверяет.

## 8. Что обновить после действия

Выбирать ничего не надо. После каждого сохранения в `actions.ts` стоит одна строка:

```ts
revalidatePath("/", "layout");
```

Next заново берёт данные для открытой страницы и для меню: остаток, долг и число новых заказов обновляются сами. Человек вернулся на вкладку браузера: `AdminLayout.tsx` тоже обновляет страницу.

Число новых заказов и возвратов для меню берёт `app/(admin)/layout.tsx` из `взятьГлавную`.

## 9. Команды

| Команда         | Что делает                       |
| --------------- | -------------------------------- |
| `npm run dev`   | запускает проект                 |
| `npm run lint`  | ищет ошибки в коде               |
| `npm run build` | проверяет типы и собирает проект |

Адрес backend, почта Gmail и пароль приложения лежат в `.env`, в GitHub этот файл не попадает. Сначала запускаем backend файлом `start-backend.cmd` в `Desktop/sklad-backend`, потом наш проект.

## 10. Где мы отступили от ТЗ преподавателя

- **Дизайн свой, «Ангар»**, а не вариант А из Figma. Функции все те же.
- **Next.js вместо Vite и React Router.** Cookies, Server Actions и `proxy.ts` вместо `localStorage`, axios в браузере и `CheckRole`. TanStack Query не нужен: данные берёт сама страница.
- **В интернет не выкладываем**, сайт и backend работают только на этом компьютере.
- MSW (поддельный сервер) не ставим: есть настоящий backend.
- `Table` и `PublicLayout` отдельно не делаем. Хватает обычного `<table>`, а у оптовика нет меню.

Это решил ты. Преподавателя лучше предупредить заранее, `TZ.md`, раздел 13.
