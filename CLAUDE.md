@AGENTS.md

---

# Joint Mobility — Лендинг курса

**Что это:** Продающий лендинг онлайн-курса по суставной мобильности бренда «Культура Движения»
**Аудитория:** Женщины 35–55 лет с болями в спине, скованностью, без опыта фитнеса
**Статус:** Production на Vercel

---

## Stack

- Next.js 16 (App Router) + TypeScript + Tailwind v4
- Нет Supabase, нет Auth, нет API — чистый фронтенд
- Деплой: Vercel (только продакшн — не `npm run dev`)
- Оплата: внешняя ссылка `https://kir-onemove.pro/vercel`

## Структура

```
app/
  layout.tsx       → Manrope шрифт, metadata, globals.css
  page.tsx         → сборка всех секций
  globals.css      → CSS переменные дизайн-системы + анимации
components/
  Hero.tsx         → заголовок, stats-карточки, CTA кнопки
  Badges.tsx       → тёмная полоса: цена / недели / минуты
  HowItWorks.tsx   → как работает курс
  ForWhom.tsx      → кому подходит (8 пунктов)
  Results.tsx      → результаты по неделям (4 карточки)
  WhyItWorks.tsx   → почему работает
  IsItForMe.tsx    → блок «Подходит ли мне»
  ContactSection.tsx → контакты: Telegram, WhatsApp, MAX, ВКонтакте
  Testimonials.tsx → карусель фото-отзывов
  HowToJoin.tsx    → 3 шага + финальный CTA блок
  Footer.tsx       → подвал
public/
  review1-7.jpg    → фото отзывов
  workout1-7.gif   → гифки тренировок
```

## Дизайн-система (CSS переменные)

```
--color-accent:       #CF5F2C   (оранжевый — основной акцент)
--color-accent-light: #FBF0EA
--color-ink:          #1C1410   (тёмно-коричневый текст)
--color-ink-muted:    #6B5A50
--color-bg:           #FFFFFF
--color-bg-alt:       #FAF8F5   (кремовый фон)
--color-bg-dark:      #5C2A0A   (тёмный — Badges и ContactSection)
--color-border:       #EAE5DF
--font-body:          Manrope (cyrillic, 400–800)
```

## Ключевые правила

1. **Только Vercel** — не запускать `npm run dev`
2. **Tailwind v4** — синтаксис отличается от v3: `@theme inline` в CSS, нет `tailwind.config.js`
3. **Нет Shadcn** — компоненты пишутся вручную через Tailwind + inline стили
4. **Нет Server Components** — все компоненты с интерактивностью `"use client"`
5. **CSS переменные** — цвета только через `var(--color-*)`, не хардкодить hex в Tailwind
6. **CTA ссылка:** `https://kir-onemove.pro/vercel` — не менять без явного запроса
7. **Анимации:** `.fade-up`, `.fade-up-1/2/3/4`, `.pulse-dot` — определены в globals.css

## Курс: ключевые факты

- Цена: **2 000 ₽**
- Длина: **12 тренировок, 4 недели + 3 бонусных**
- Формат: 30 мин/день, дома, без оборудования
- Доступ: сразу после оплаты, на платформе kir-onemove.pro
- Контакт: Telegram @culturemove, WhatsApp +7 937 551-01-21
