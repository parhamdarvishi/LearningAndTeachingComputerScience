---
title: بازبینی Layered Architecture
lang: fa
dir: rtl
chapter: 25
section: تاریخ و تحول
tags:
  - architecture
  - layered
  - data-centric
  - ports-and-adapters
created: 2026-11-15
---

> [!abstract] فصل ۲۵ — تاریخ و تحول
> طراحی کلاسیک لایه‌ای — **user interface → business → data access** — دو مسئله دارد: **business به data access couple است**، و **data-centric** است. برعکس‌کردن وابستگی — یک **interface** به نام `IRepository` در لایهٔ services و **implementation** در لایهٔ data access — آن را حذف می‌کند، و این دقیقاً ایدهٔ پشت **ports and adapters** است.

# ۲۵ — بازبینی Layered Architecture

## طراحی کلاسیک لایه‌ای

```text
   User Interface  ──►  Business  ──►  Data Access  ──►  DB
                         Login/Access, logic
```

> [!warning] مسئلهٔ ۱ — business به data access couple است
> مسئلهٔ اصلی طراحی **layered** این است که **هر چیز مربوط به infrastructure در لایهٔ زیر آن تمام می‌شود**، و **لایهٔ business به لایهٔ data access couple می‌شود**.

> [!warning] مسئلهٔ ۲ — data-centric
> مسئلهٔ دوم **مرکزیت داده** است. در معماری‌های بعدی می‌خواهیم از طراحی **data-centric** فاصله بگیریم.

## راه‌حل — وابستگی را برعکس کن

```text
   ┌──────────────────────┐        ┌──────────────────────┐
   │  Services Layer      │        │  Data Access Layer   │
   │                      │        │                      │
   │  IRepository   ◄─────┼────────┤  Repository :        │
   │  (interface)         │ impl.  │  IRepository         │
   └──────────────────────┘        └──────────────────────┘
```

> [!important] نتیجه
> وابستگی به **data access** رفته است. **interface** در **لایهٔ services** و **implementation** در **لایهٔ data access** زندگی می‌کند. اگر فردا بخواهیم implementation را عوض کنیم، این کار **به‌راحتی** رخ می‌دهد — لایهٔ business هرگز تغییر نمی‌کند.

> [!info] این همان **ports and adapters pattern** — یا **Port and adapter pattern** است. بسیار شبیه چیزی است که [[26 - Hexagonal, Onion and Ports and Adapters|Hexagonal]] و Clean Architecture رسمیت می‌بخشند.

| قبل | بعد |
| ------ | ----- |
| Business → DataAccess (concrete) | Business → `IRepository` (abstraction) |
| جایگزینی ORM به کد business دست می‌زند | جایگزینی implementation فقط به adapter دست می‌زند |
| Data-centric | Domain-centric |

> [!tip] در یک جمله
> *interface را جایی تعریف کن که **استفاده** می‌شود، implementation را جایی که **باید باشد**.* همین یک قاعده تمام راه‌حل است.

> [!info] بعدی
> همان ایده تا مرکز → [[26 - Hexagonal, Onion and Ports and Adapters]].

---

**قبلی:** [[24 - Architecture Decisions Revisited]] · **فهرست:** [[00 - Index]] · **بعدی:** [[26 - Hexagonal, Onion and Ports and Adapters]]

#architecture/layers
