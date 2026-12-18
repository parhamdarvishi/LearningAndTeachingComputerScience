---
title: Typeها در GraphQL
lang: fa
dir: rtl
chapter: 20
section: Query Type و Typeها
tags:
  - graphql
  - types
  - schema
  - query-type
created: 2026-11-15
---

> [!abstract] فصل ۲۰ — Query Type و Typeها
> کاتالوگ کامل type — و دلیلی که **`Query`** خاص است: همان
> **root object**ی است که client همیشه از آن شروع می‌کند.

# ۲۰ — Typeها در GraphQL

## کاتالوگ type

| نوع type | اعلام با | مثال | هدف |
| --------- | ------------- | ------- | ------- |
| **Object** | `type` | `type User { id: ID! }` | یک چیز با فیلد |
| **Scalar** | built-in / `scalar` | `String`، `Int`، `DateTime` | یک مقدار برگ |
| **Enum** | `enum` | `enum Role { ADMIN USER }` | مجموعه‌ای ثابت از نام‌ها |
| **Input object** | `input` | `input UserInput { id: ID! }` | شکل آرگومان (client → server) |
| **Interface** | `interface` | `interface Node { id: ID! }` | یک قرارداد مشترک |
| **Union** | `union` | `union Search = User \| Product` | یکی از چند object type |
| **Special root** | قرارداد | `Query`، `Mutation`، `Subscription` | سه entry point |

## Root typeهای خاص

> [!info] از منبع
> - **Query** — برای عملیات fetch (خواندن).
> - **Mutation** — برای عملیات نوشتن.
> - **Subscription** — برای به‌روزرسانی‌های real-time.

```graphql
schema {
  query:        Query
  mutation:     Mutation
  subscription: Subscription
}
```

> [!tip] فقط `Query` الزامی است
> یک API فقط-خواندنی **فقط** به `Query` نیاز دارد. `Mutation` همان لحظه لازم می‌شود که چیزی می‌نویسد؛ `Subscription` فقط اگر push می‌کنید. Hot Chocolate هر یک را با `AddQueryType<T>()`، `AddMutationType<T>()`، `AddSubscriptionType<T>()` ثبت می‌کند.

## type مربوط به `Query` چیست؟ (از منبع)

### ۱. Root Object خاص

> در یک schema مربوط به GraphQL، **`Query`** یک type خاص است که تعریف می‌کند **چه داده‌ای می‌تواند fetch شود**.

مثل یک **کاتالوگ** است که همهٔ عملیات «خواندن» موجود را فهرست می‌کند.

### ۲. فیلدهایی را که می‌توانید بخواهید تعریف می‌کند

> هر فیلد در `Query` متناظر با یک **عملیات یا resource مشخص و قابل‌fetch** است.

فیلدها می‌توانند **scalarها، objectها، listها یا typeهای پیچیده‌تر** برگردانند.

### ۳. Keyword رزرو‌شده نیست، اما قرارداد است

> GraphQL **الزام نمی‌کند** که root query type نامش `Query` باشد، اما این **قرارداد رایج** است.

```graphql
# legal, but unconventional
schema { query: RootQuery }
type RootQuery { users: [User!]! }
```

```text
   client operation
        │
        ▼
   ┌─────────┐   every query starts here
   │  Query  │ ──► users ────► [User!]! ──► User ──► family: String!
   └─────────┘   products ───► [Product!]!
                 me ─────────► User
                 │
                 └─ the ONLY entry point for reads: there is no `GET /users`
```

> [!warning] هر خواندن باید از `Query` قابل‌دسترس باشد
> «هر جا شروع کن» وجود ندارد. اگر یک type هیچ فیلدی **از `Query`** به آن نرساند (مستقیم یا از طریق type دیگر)، **غیرقابل‌دسترس** است — و یک linter schema آن را به‌عنوان type یتیم علامت می‌زند.

> [!danger] `Query` یک namespace جهانی واحد است
> همهٔ فیلدهای root **یک namespace تخت** را به اشتراک می‌گذارند. `users`، `products`، `orders`، `me`، `search` — بدون segment URL، بدون versioning، بدون تودرتو برای سازمان‌دهی‌شان. بیش از ~۵۰ فیلد root، آن‌ها را به **type extensionها** تقسیم کنید (`QueryUserType`، `QueryOrderType`) یا schema غیرقابل‌ناوبری می‌شود.

> [!note] بعدی
> **خوانا** کردن کل schema برای ماشین‌ها و انسان‌ها: [[21 - Voyager]].

---

**قبلی:** [[19 - Concatenate and Group By]] · **فهرست:** [[00 - Index]] · **بعدی:** [[21 - Voyager]]

#graphql/types
