# Agent Rules — Joint Mobility

## Next.js 16 + Tailwind v4

**ВАЖНО:** Это Next.js 16 с Tailwind v4 — API отличается от обучающих данных.

- Перед изменениями прочитай `node_modules/next/dist/docs/`
- Tailwind v4: конфигурация через `@theme inline` в `globals.css`, **нет** `tailwind.config.js`
- Tailwind v4: синтаксис импорта `@import "tailwindcss"`, не `@tailwind base/components/utilities`
- Нет `pages/` директории — только App Router (`app/`)

## Компоненты

- Все компоненты с hover/state/scroll — `"use client"`
- Статичные секции без интерактивности — Server Components (без директивы)
- Стили: Tailwind классы + `style={{ ... }}` для значений из дизайн-системы
- Цвета: **всегда** через `var(--color-*)`, никогда не хардкодить `#CF5F2C` в Tailwind классах
- Hover эффекты через `onMouseEnter/onMouseLeave` (текущий паттерн в проекте)

## Дизайн

- Шрифт Manrope уже подключён через `next/font/google` в `layout.tsx` — не переподключать
- Анимации `fade-up`, `pulse-dot` определены в `globals.css` — использовать классами
- Секции: `w-full px-6 py-16 md:px-16 lg:px-24` — стандартный padding
- Контейнер: `max-w-6xl mx-auto` — стандартная ширина
- Скругления: `rounded-2xl` (карточки), `rounded-3xl` (крупные блоки)

## Что не трогать без явного запроса

- URL оплаты: `https://kir-onemove.pro/vercel`
- CSS переменные в `globals.css`
- Существующие контактные ссылки (Telegram, WhatsApp, MAX, ВКонтакте)
- Метаданные в `layout.tsx`
