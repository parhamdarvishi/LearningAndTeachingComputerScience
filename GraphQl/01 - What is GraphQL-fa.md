---
title: GraphQL چیست
lang: fa
dir: rtl
chapter: 1
section: مبانی
tags:
  - graphql
  - api-design
  - query-language
created: 2026-11-15
---

> [!abstract] فصل ۰۱ — مبانی
> **GraphQL یک query language برای APIها است** — و یک **runtime** برای برآورده کردن آن
> queryها با دادهٔ موجود شما. clientها **دقیقاً همان چیزی را که لازم دارند** می‌خواهند، و نه چیزی بیشتر.

# ۰۱ — GraphQL چیست؟

## تعریف

> **یک query language برای API شما.** GraphQL یک **query language برای APIها** است و یک **runtime** برای برآورده کردن آن queryها با دادهٔ موجود شما.

GraphQL یک **توصیف کامل و قابل‌فهم** از دادهٔ API شما فراهم می‌کند، به clientها قدرت می‌دهد **دقیقاً همان چیزی را که لازم دارند و نه بیشتر** بخواهند، **تکامل API در طول زمان** را آسان‌تر می‌کند، و **ابزارهای توسعه‌دهندهٔ** قدرتمندی را ممکن می‌سازد.

## GraphQL چیست؟

GraphQL یک **query language توسعه‌دهنده-پسند برای وب مدرن** است. نحوهٔ fetch کردن داده توسط اپ‌ها از یک API را متحول می‌کند، به شما امکان می‌دهد دقیقاً همان چیزی را که لازم دارید با **یک query** بگیرید.

با یک **schema با تایپ قوی** در هستهٔ خود، GraphQL به شما کمک می‌کند **رابطه‌های بین داده را در هر تعداد سامانه** تعریف کنید — تا بتوانید روی *داده‌تان چه می‌تواند بکند* تمرکز کنید به‌جای *کجا ذخیره شده*.

```text
┌──────────────────────────────────────────────────────────────┐
│  "what your data can do"      ← the schema describes THIS    │
│  ─────────────────────                                       │
│  type Fruit {                                                │
│    name: String!                                             │
│    soldBy: Shop!          ← relationships, not storage        │
│  }                                                            │
└──────────────────────────────────────────────────────────────┘
              ▲                                        │
              │  the client asks for a shape           │ "where it's stored"
              │  the server decides where the data     ▼  is an implementation
              │  actually lives (SQL, REST, gRPC, a file, …)   detail
```

> [!info] سه چیز در یک جمله
> - **Query language** → client *توصیف می‌کند* پاسخ را که می‌خواهد.
> - **Runtime** → server آن توصیف را از منابع دادهٔ موجود *برآورده می‌کند*.
> - **Type system** → **schema** شکل را در هر دو طرف تضمین می‌کند.

> [!tip] شهود یک‌خطی
> **REST** می‌گوید *«این یک resource است، تمامش را بردار.»*
> **GraphQL** می‌گوید *«نام فیلدهای مورد نظرت را بگو، من دقیقاً همان‌ها را برمی‌گردانم.»*

> [!note] بعدی
> GraphQL چطور کنار REST قرار می‌گیرد: [[02 - REST vs GraphQL]]

---

**فهرست:** [[00 - Index]] · **بعدی:** [[02 - REST vs GraphQL]]

#graphql/foundations
