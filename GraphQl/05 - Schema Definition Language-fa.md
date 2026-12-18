---
title: Schema Definition Language
lang: fa
dir: rtl
chapter: 5
section: Schema
tags:
  - graphql
  - sdl
  - schema
created: 2026-11-15
---

> [!abstract] فصل ۰۵ — Schema
> schema مربوط به GraphQL **زبان خودش** را دارد: **Schema Definition Language (SDL)**.
> Hot Chocolate به ما اجازه می‌دهد بیشتر آن را رد کنیم، اما SDL همچنان *زبان مشترک* بین تیم‌های API و client است.

# ۰۵ — Schema Definition Language

## تعریف

> schema مربوط به GraphQL زبان خودش را دارد به نام **schema definition language**، یا **SDL**.

ما فقط به‌اختصار **syntax** مربوط به SDL را پوشش می‌دهیم — این **هدف** دوره نیست. در درس‌های بعدی دقیقاً می‌بینیم که **Hot Chocolate**، framework مربوط به GraphQL server که این‌جا استفاده می‌شود، چطور به ما اجازه می‌دهد GraphQL را **در C#** پیاده کنیم بدون درگیری با جزئیات syntax مربوط به SDL.

> [!info] چرا هنوز یادش بگیریم؟
> SDL **زبان مشترک** هنگام گفتگو دربارهٔ schema بین **تیم API** و **تیم‌های اپ client** خواهد بود. هر ابزار GraphQL — Voyager، Banana Cake Pop، GraphQL Docs — به SDL حرف می‌زند.

## syntax در یک مثال

```graphql
type Fruit {
  name: String!
  quantity: Int
  averageWeight: Float
  hasEdibleSeeds: Boolean
  nutrients: [String!]!
}
```

| خط | معنا |
| ---- | ------- |
| `type Fruit { ... }` | یک **object type** به نام `Fruit` اعلام می‌کند |
| `name: String!` | یک string **non-null** — `!` یعنی *الزامی* |
| `quantity: Int` | یک عدد صحیح **nullable** — می‌تواند `null` باشد |
| `averageWeight: Float` | یک عدد اعشاری nullable |
| `hasEdibleSeeds: Boolean` | یک boolean nullable |
| `nutrients: [String!]!` | یک **لیست non-null از stringهای non-null** |

## بلوک‌های سازندهٔ SDL

| Keyword | اعلام می‌کند | مثال |
| ------- | -------- | ------- |
| `type` | یک object type | `type Fruit { ... }` |
| `interface` | یک type انتزاعی | `interface Node { id: ID! }` |
| `union` | یکی از چند | `union SearchResult = Fruit \| Shop` |
| `enum` | مجموعه‌ای ثابت از مقدارها | `enum Color { RED GREEN BLUE }` |
| `input` | یک object آرگومان | `input FruitInput { name: String! }` |
| `scalar` | یک primitive سفارشی | `scalar DateTime` |
| `schema` | نام‌های root type | `schema { query: Query }` |

## Descriptionها بخشی از SDL هستند

```graphql
"""
A fruit that can be sold in a shop.
"""
type Fruit {
  "The display name."
  name: String!
}
```

> [!tip] Descriptionها به documentation تبدیل می‌شوند
> متن در `"""triple quotes"""` (یا `"single quotes"`) **قابل introspect** است: در Banana Cake Pop، Voyager، GraphQL Docs و هر plugin مربوط به IDE ظاهر می‌شود. بنویسیدش — ارزان‌ترین مستندسازی‌ای است که تا به حال تولید خواهید کرد. ببینید [[22 - Better Documentation]].

> [!warning] SDL همان JSON نیست
> یک فایل schema با پسوند `.graphql` **فقط typeها** را دارد — بدون داده، بدون کاما، بدون مقدار. اگر خودتان را در حال نوشتن `{ name: "Apple" }` درون یک `type` یافتید، دارید یک **query** می‌نویسید، نه یک schema.

> [!note] بعدی
> خودِ scalar و object typeها — و مهم‌تر از همه **nullability**: [[06 - Data Types]].

---

**قبلی:** [[04 - Anatomy of a GraphQL Server]] · **فهرست:** [[00 - Index]] · **بعدی:** [[06 - Data Types]]

#graphql/sdl
