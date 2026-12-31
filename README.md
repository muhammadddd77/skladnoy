# skladnoy

Склад и продажи: сайт для владельца склада, кассиров и оптовиков.

## Запуск

1. Запустить backend на `http://localhost:4000`.
2. Скопировать `.env.example` в `.env`. Для писем вписать `GMAIL_LOGIN` и `GMAIL_PASSWORD` (пароль приложения Google).
3. Выполнить `npm install` и `npm run dev`.
4. Открыть `http://localhost:5173`.

## Готово

Вход, роли, меню админа, главная, товары с фото и QR, приход, выход со склада, накладные, магазины и кассиры, оптовики, ссылки на заказ, страница оптовика, заказы, касса, возвраты, партии.

## Открыть с любого телефона

Выполнить `npm run internet`. Нужен файл `cloudflared.exe` в папке проекта. Адрес появится в окне, окно не закрывать.

## На чём сделано

Next.js, React, TypeScript, cookies, `proxy.ts`, Server Actions, React Hook Form, Zod, Zustand, Tailwind.

Что дальше, написано в `TZ.md`. Где лежат файлы, написано в `ARCHITECTURE.md`.
