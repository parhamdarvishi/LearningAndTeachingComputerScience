---
title: نرمال‌سازی پایگاه داده
lang: fa
dir: rtl
chapter: 3
section: طراحی پایگاه داده
tags:
  - ado-net
  - sql
  - database-design
  - normalization
created: 2026-11-14
---

> [!abstract] فصل ۰۳ — طراحی پایگاه داده
> **Normalization** یک فرایند گام‌به‌گام برای حذف **افزونگی (redundancy)** و **anomalyهای وابستگی (dependency)** از یک schema رابطه‌ای است: `1NF → 2NF → 3NF → BCNF → 4NF → 5NF`.

# ۰۳ — نرمال‌سازی پایگاه داده (NF)

> [!quote] از منبع
> **Normal Form (NF)** — schema گام‌به‌گام پالایش می‌شود: **First Normal Form (`1NF`)**، **Second Normal Form (`2NF`)**، **Third Normal Form (`3NF`)** و سپس `BCNF`، `4NF` و `5NF`.

```text
 ┌──────┐   ┌──────┐   ┌──────┐   ┌──────┐   ┌──────┐   ┌──────┐
 │ 1NF  │──►│ 2NF  │──►│ 3NF  │──►│ BCNF │──►│ 4NF  │──►│ 5NF  │
 └──────┘   └──────┘   └──────┘   └──────┘   └──────┘   └──────┘
  atomic     no partial  no transitive  no "non-key
  values     dependencies dependencies   determines non-key" rule
```

## سه فرم اول

| فرم | قاعده | چه چیزی باید حذف شود |
| :--: | ---- | -------------------- |
| **`1NF`** — First Normal Form | **یک مقدار atomic در هر ستون** | گروه‌های تکرارشونده، فهرست‌های درون یک خانه (`"red, green, blue"`)، مقادیر غیر atomic |
| **`2NF`** — Second Normal Form | **همهٔ شرط‌های `1NF` را برآورده می‌کند** | **وابستگی‌های جزئی (partial)** — یک attribute غیرکلیدی که به **فقط بخشی از** یک کلید مرکب وابسته است |
| **`3NF`** — Third Normal Form | **همهٔ شرط‌های `2NF` را برآورده می‌کند** | **وابستگی‌های گذرا (transitive)** — یک attribute غیرکلیدی که به **یک attribute غیرکلیدی دیگر** وابسته است، نه به کلید |

## تعریف‌های کمینه، هر کدام در یک خط

- **`1NF`** — *هر سطر یک شناسهٔ یکتا دارد و هر ستون یک مقدار نگه می‌دارد.*
- **`2NF`** — *`1NF`، به‌علاوه هیچ ستونی به بخشی از کلید وابسته نیست.*
- **`3NF`** — *`2NF`، به‌علاوه هیچ ستونی به ستون غیرکلیدی دیگری وابسته نیست.*

## یک مثال کوچکِ حل‌شده

```text
✗  Unnormalized                    ✓  Third Normal Form
┌────────┬───────────────┬──────────────┬──────────────┐
│ OrderId│ Products      │ CustomerName │ CustomerCity │   ← 1NF fails:
├────────┼───────────────┼──────────────┼──────────────┤     "Products" is a list
│ 1      │ Pen, Paper    │ Alice        │ Tehran       │   ← 3NF fails:
└────────┴───────────────┴──────────────┴──────────────┘     City depends on Customer, not OrderId
```

```text
Orders(order_id PK, customer_id FK)              -- one row per order
OrderItems(order_id FK, product_id FK, qty)      -- 1NF: one product per row (2NF: full composite key)
Customers(customer_id PK, name)                  -- 3NF: name depends on customer_id only
Cities(city_id PK, name)                         -- 3NF: no transitive customer → city → city data
```

> [!tip] همان عبارت کلاسیک
> هر ستون غیرکلیدی باید به **کلید، کلِ کلید و تنها کلید** وابسته باشد.

> [!warning] بیش از حد نرمال نکنید
> قواعد سرانگشتی: **برای OLTP تا `3NF` نرمال کنید** (درستی، بدون anomaly به‌روزرسانی) و **برای گزارش‌گیری/تحلیل با خواندن سنگین، آگاهانه denormalize کنید** (joinهای کمتر، خواندن سریع‌تر). یک schema کاملاً نرمال‌شدهٔ `5NF` در کد application به‌ندرت پاسخ درست است.

بعد، اینکه آن schema نرمال‌شده چطور به کد C# نگاشت می‌شود: [[04 - Mapping a Class to a Table]].

---

**قبلی:** [[02 - Connected and Disconnected Data Access]] · **بعدی:** [[04 - Mapping a Class to a Table]]

#ado-net/database-design/normalization
