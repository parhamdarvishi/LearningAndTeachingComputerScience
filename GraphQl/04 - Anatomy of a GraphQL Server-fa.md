---
title: آناتومی GraphQL Server
lang: fa
dir: rtl
chapter: 4
section: آناتومی Server
tags:
  - graphql
  - schema
  - operations
created: 2026-11-15
---

> [!abstract] فصل ۰۴ — آناتومی Server
> یک GraphQL server **یک schema** (نقشه) به‌همراه **یک entry point** است که
> سه نوع operation را می‌پذیرد: **query**، **mutation** و **subscription**.

# ۰۴ — آناتومی GraphQL Server

## دو بخش

```text
┌──────────────────────────── GraphQL server ────────────────────────────┐
│                                                                        │
│  ① THE SCHEMA  ──────────────────────────────  the blueprint           │
│     a collection of types and fields                                    │
│     NO actual data lives here — only the SHAPES                        │
│                                                                        │
│  ② THE ENTRY POINT  ─────────────────────────  the three doors         │
│     query        → READS data                                          │
│     mutation     → CHANGES data                                        │
│     subscription → LISTENS to live, streaming data                     │
│                                                                        │
└────────────────────────────────────────────────────────────────────────┘
```

## ① Schema

> **schema** مربوط به GraphQL مجموعه‌ای از **typeها و fieldها** است که تصویر جامع **هر کاری که می‌توانیم** با داده در یک GraphQL server بکنیم را می‌سازد.

- **هیچ دادهٔ واقعی این‌جا زندگی نمی‌کند** — فقط **اسکلت شکل‌ها** که دادهٔ زنده با آن‌ها منطبق خواهد بود.
- مثل یک **نقشه** فکر کنید: معمار اتاق‌ها را می‌کشد، سازنده (resolverهای شما) مبلمان را می‌چیند.

## ② Entry Point

> یک **operation** در GraphQL — چیزی که client به GraphQL server می‌فرستد — می‌تواند یک **query**، یک **mutation**، یا یک **subscription** باشد.

| Operation | Verb | هدف | قیاس |
| --------- | :--: | ------- | ------- |
| **query** | `query` | داده را *می‌خواند* | `GET` |
| **mutation** | `mutation` | داده را *تغییر می‌دهد* | `POST` / `PUT` / `DELETE` |
| **subscription** | `subscription` | به **دادهٔ زنده و streaming** گوش می‌دهد | WebSocket push |

```graphql
# reads
query {
  mostPopularFruit { name }
}

# changes
mutation {
  addFruit(input: { name: "Mango", quantity: 10 }) { id name }
}

# listens — stays open, the server pushes on every change
subscription {
  fruitAdded { name quantity }
}
```

> [!info] یک schema، سه root
> هر سه operation **روی همان schema** resolve می‌شوند. آن‌ها فقط سه **root type خاص** هستند — ببینید [[20 - Types in GraphQL]].

> [!warning] تصور غلط رایج
> یک **query** صرفاً به این دلیل که *query* نامیده می‌شود به‌طور خودکار side-effect-free **نیست** — اما **باید** باشد. resolverهای پشت `query` هرگز نباید بنویسند. هر چیزی که می‌نویسد به `mutation` تعلق دارد، تا clientها بتوانند با خیال راحت retry کنند.

> [!tip] مدل ذهنی
> **Schema = قرارداد.** **Operation = درخواست.** **Resolver = کدی که واقعاً مقدار را واکشی می‌کند.**

---

**قبلی:** [[03 - GraphQL Versions]] · **فهرست:** [[00 - Index]] · **بعدی:** [[05 - Schema Definition Language]]

#graphql/schema
