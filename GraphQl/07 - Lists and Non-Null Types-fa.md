---
title: Listها و Non-Null Typeها
lang: fa
dir: rtl
chapter: 7
section: Data Typeها
tags:
  - graphql
  - data-types
  - lists
  - nullability
created: 2026-11-15
---

> [!abstract] فصل ۰۷ — Data Typeها
> می‌توانید **هر typeای را wrap کنید** تا listها و قیدهای non-null را بیان کنید.
> `[User]`، `[User!]`، `[User]!` و `[User!]!` **چهار قرارداد متفاوت** هستند.

# ۰۷ — Listها و Non-Null Typeها

## چهار ترکیب

> می‌توانید هر typeای را wrap کنید تا قیدهای **list** و **non-null** را بیان کنید:

| Syntax | خود لیست | آیتم‌ها |
| ------ | --------------- | --------- |
| `[User]` | nullable | nullable |
| `[User!]` | nullable | **نباید null باشد** |
| `[User]!` | **non-null** | می‌تواند null باشد |
| `[User!]!` | **non-null** | **نباید null باشد** |

```graphql
type Query {
  a: [User]     # null ✓   |  [null, null] ✓
  b: [User!]    # null ✓   |  [null, null] ✗
  c: [User]!    # null ✗   |  [null, null] ✓
  d: [User!]!   # null ✗   |  [null, null] ✗
}
```

> [!info] براکت‌ها را از داخل به بیرون بخوانید
> `[User!]!` این‌طور خوانده می‌شود: *«یک لیست **non-null** (`!` بیرونی) که اعضایش `User`های **non-null** (`!` درونی) هستند.»*
> `!` **بیرونی** دربارهٔ **لیست** حرف می‌زند؛ `!` **درونی** دربارهٔ **هر عضو**.

## هر ترکیب چه چیزی را مجاز می‌کند

| شکل | پاسخ قانونی است؟ |
| ----- | ------------------ |
| `[User]` | `null` · `[]` · `[null]` · `[{ ... }]` |
| `[User!]` | `null` · `[]` · `[{ ... }]` — اما **نه** `[null]` |
| `[User]!` | `[]` · `[null]` · `[{ ... }]` — اما **نه** `null` |
| `[User!]!` | `[]` · `[{ ... }]` — **فقط** این دو |

> [!warning] لیست خالی `null` نیست
> `[]` **هر چهار** شکل را برآورده می‌کند — یک لیست non-null می‌تواند خالی باشد. «non-null» هرگز یعنی «non-empty». اگر به *حداقل یکی* نیاز دارید، آن یک **قاعدهٔ کسب‌وکاری** است، نه چیزی که type system بتواند بگوید.

## در صورت نقض چه می‌شود

اگر یک resolver برای یک فیلد **non-null** مقدار `null` برگرداند، GraphQL **نزدیک‌ترین والد nullable را null می‌کند** و خطا ثبت می‌کند.

```text
[User!]! returns [ {...}, null ]
        │
        ├─ item is null but element is non-null   → error recorded
        └─ list is non-null                       → propagate upward
                 │
                 └─ parent field is nullable?  → parent becomes null
                    parent field is non-null?  → keep propagating
```

> [!danger] آبشار null-propagation
> یک آیتم بد درون `[User!]!` می‌تواند **کل پاسخ** را خالی کند اگر هر جد بالایی هم `!` باشد. به همین دلیل `!` تهاجمی همه‌جا یک ریسک واقعی outage است — یک سطر بد کل payload را می‌کشد.

> [!tip] پیش‌فرض‌های عمل‌گرایانه
> از **`[User!]!`** استفاده کنید وقتی collection واقعاً همیشه حاضر است و سطرها هرگز null نیستند (حالت عادی یک endpoint لیست). از **`[User]`** استفاده کنید تا وقتی شکل هنوز ناپایدار است.

> [!note] بعدی
> حالا که typeها معلوم شد، بیایید یک operation *بفرستیم*: [[08 - Anatomy of a GraphQL Operation]].

---

**قبلی:** [[06 - Data Types]] · **فهرست:** [[00 - Index]] · **بعدی:** [[08 - Anatomy of a GraphQL Operation]]

#graphql/data-types
